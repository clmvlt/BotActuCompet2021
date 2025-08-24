const { Message, Client, MessageEmbed } = require("discord.js");
const tickets = require('./../../data/tickets.json');
const messages = require('./../../data/messages.json');
const config = require('./../../data/config.json');
const { stringToTime } = require('string-to-time');
const fs = require('fs');
const giveaway = require('./../../data/giveaway.json');
const dir_giveaway = './data/giveaway.json';

/**
 * @param {Message} m 
 */
module.exports = async function(m) {
    if (!m.member.permissions.has('MANAGE_MESSAGES')) return m.reply(messages.PermissionsInsufisantes).catch(()=>{});
    const filter = msg => msg.author.id === m.author.id;

    const embed = new MessageEmbed();
    embed.setTitle(config.embeds.giveaway.emote + " Nouveau giveaway");
    embed.setColor(config.embeds.giveaway.color);
    embed.setAuthor({
        name: m.guild.name+' | Giveaway',
        iconURL: m.guild.iconURL()
    });
    m.delete().catch(()=>{});
    var mEmbed = await m.channel.send({
        embeds: [embed]
    });

    var recompense = "Rien", gagnants = 0, duree = 0, host = m.author.id, end;
    var mTempRecompense = await m.channel.send('Quelle est la récompense du giveaway ?');

    const collector = m.channel.createMessageCollector({ filter, time: 240_000, max: 1 });
    collector.on('collect', async msg => { 
        if (msg.content == null) return m.reply(messages.Erreur).catch(()=>{});
        recompense = msg.content;
        msg.delete().catch(()=>{});
        mTempRecompense.delete().catch(()=>{});
        embed.setDescription("> 🎁 " + recompense);
        mEmbed.edit({embeds:[embed]}).catch(()=>{});
        var mTempGagnants = await m.channel.send('Combien de gagnants ?');
        const collector = m.channel.createMessageCollector({ filter, time: 240_000, max: 1 });
        collector.on('collect', async msg => { 
            if (msg.content == null) return m.reply(messages.Erreur).catch(()=>{});
            gagnants = parseInt(msg.content);
            if (gagnants == 0 || gagnants == NaN || gagnants.toString() == 'NaN') return m.channel.send(messages.Erreur).catch(()=>{});
            embed.setDescription(embed.description+"\n> Gagnants : " + gagnants.toString());
            mEmbed.edit({embeds:[embed]}).catch(()=>{});
            msg.delete().catch(()=>{});
            mTempGagnants.delete().catch(()=>{});
            var mTempDuree = await m.channel.send('Durée ? ex: `2d 4h 36m`');
            const collector = m.channel.createMessageCollector({ filter, time: 240_000, max: 1 });
            collector.on('collect', async msg => { 
                if (msg.content == null) return m.reply(messages.Erreur).catch(()=>{});
                var time = stringToTime(msg.content);
                duree += time.d * 86400000;
                duree += time.h * 3600000;
                duree += time.m * 60000;
                if (duree == 0 || duree == NaN || duree.toString() == 'NaN') return m.channel.send(messages.Erreur).catch(()=>{});
                end = Date.now() + duree
                var endDate = new Date(end);
                embed.setDescription(embed.description + `\n\n__**Durée :**__  ${time.d > 0 ? time.d + " jours" : ""}  ${time.h > 0 ? time.h + " heures" : ""}  ${time.m > 0 ? time.m + " minutes" : ""}\n_Organisé par : <@${host}>_\n\n**⏱️ Finis le :** ${endDate.getDate() < 10 ? "0"+endDate.getDate() : endDate.getDate()}/${(endDate.getMonth() + 1) < 10 ? "0"+(endDate.getMonth() + 1) : (endDate.getMonth() + 1)}/${endDate.getFullYear()} à ${endDate.getHours()}h${endDate.getMinutes() < 10 ? "0"+endDate.getMinutes():endDate.getMinutes()}\n_Pour participer, cochez la réaction présente ci-dessous._`);
                mEmbed.edit({embeds:[embed]}).catch(()=>{});
                msg.delete().catch(()=>{});
                mTempDuree.delete().catch(()=>{});
                mEmbed.react(config.embeds.giveaway.emote);
                giveaway.push({
                    debut: Date.now(),
                    duree: duree,
                    gains: recompense,
                    hoster: host,
                    msgId: mEmbed.id,
                    channelId: mEmbed.channelId,
                    nbVainqueurs: gagnants,
                    ended: false,
                    participants: []
                });
                fs.writeFileSync(dir_giveaway, JSON.stringify(giveaway));
            });
        });
    });
}
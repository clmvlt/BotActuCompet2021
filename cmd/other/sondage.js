const { Message, Client, MessageEmbed } = require("discord.js");
const tickets = require('../../data/tickets.json');
const messages = require('../../data/messages.json');
const config = require('../../data/config.json');
const fs = require('fs');

const dir_tickets = './data/tickets.json';

/**
 * @param {Message} m 
 */
module.exports = async function(m) {
    var user = m.author;
    const embedSondage = new MessageEmbed();
    embedSondage.setAuthor({
        name: "l'Actu Compétitive | Sondage",
        iconURL: m.guild.iconURL()
    })
    embedSondage.setColor(config.embeds.tickets.color);
    m.channel.send({
        embeds: [embedSondage],
        content: 'Question du sondage :\nSous ce format `Aimez-vous les fleures ?`'
    }).then(msg=>{
        const collector = msg.channel.createMessageCollector({filter: m=>m.author.id==user.id, max: 1, time: 30000});
        collector.on('end', collects=>{
            if (collects.size == 0)
                msg.delete().catch(()=>{});
        });
        collector.on('collect', m => {
            if (m.content == null) return;
            var embed = msg?.embeds[0];
            if (!embed) return;
            embed.setDescription("__"+m.content+"__\n\n");
            msg.edit({
                embeds: [embed],
                content: 'Réponses du sondage :\nSous ce format `Emoji-Reponse`\nEx: `🌹-Oui`\n*STOP Pour arrêter*'
            })
            m.delete().catch(()=>{});
            const collector = msg.channel.createMessageCollector({filter: m=>m.author.id==user.id});
            collector.on('end', collects=>{
                if (collects.size == 0)
                    msg.delete().catch(()=>{});
            });
            collector.on('collect', async m =>{
                if (m.content == null) return;
                var embed = msg?.embeds[0];
                if (!embed) return;
                if (m.content.toLowerCase() == 'stop') {
                    msg.channel.send({
                        embeds:[embed]
                    }).then(m=>{
                        msg.reactions.cache.forEach(r=>{
                            m.react(r.emoji.name);
                        });
                        msg.delete().catch(()=>{});
                        collector.stop();
                    });
                    m.delete().catch(()=>{});
                    return;
                }
                var args = m.content.split('-');
                if (args.length<2) return m.reply('ERREUR DE FORMAT').then(msg=>{
                    m.delete().catch(()=>{});
                    setTimeout(() => {
                            msg.delete().catch(()=>{});
                    }, 3000);
                });
                var emote = args[0]?.replace(' ', '');
                args.shift();
                var reponse = args.join('-');
                if (msg.reactions.cache.find(r=>r.emoji.name==emote)) 
                    return m.reply('ERREUR D\'EMOJIS').then(msg=>{
                        m.delete().catch(()=>{});
                        setTimeout(() => {
                                msg.delete().catch(()=>{});
                        }, 3000);
                    })
                msg.react(emote).then(msg=>{
                    embed.setDescription(embed.description+"\n\n"+emote+" "+reponse);
                    msg.message.edit({
                        embeds: [embed]
                    });
                    m.delete().catch(()=>{});
                }).catch(()=>{
                    m.reply('ERREUR D\'EMOJIS').then(msg=>{
                        m.delete().catch(()=>{});
                        setTimeout(() => {
                                msg.delete().catch(()=>{});
                        }, 3000);
                    })
                })
            });
        })
    });
    m.delete().catch(()=>{});
}
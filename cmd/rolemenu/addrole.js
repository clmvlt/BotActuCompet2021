const { Message, Client, MessageEmbed, Guild } = require("discord.js");
const fs = require("fs");
const tickets = require('../../data/tickets.json');
const messages = require('../../data/messages.json');
const config = require('../../data/config.json');
const roles = require('../../data/roles.json');

const dir_roles = './data/roles.json'

/**
 * 
 * @param {Guild} guild 
 * @param {Message} m 
 */
module.exports = async function(m) {
    m.channel.send(messages.roles.MentionezLeRoleAdd);
    var user = m.author;

    const collector = m.channel.createMessageCollector({filter: msg=>msg.author.id==user.id, max: 1, time: 60000});
    collector.on('end', collects=>{
        if (collects.size == 0)
            m.channel.send(messages.Expire).catch(()=>{});
    });
    collector.on('collect', async m=>{
        var roleId = m?.content?.replace('<@&', '').replace('>', '');
        var role = await m.guild.roles.fetch(roleId).catch(()=>{});
        if (!role) return m.reply(messages.RoleIntrouvable).catch(()=>{});
        var roleJSON = roles.roles.find(r=>r.idRole==roleId);
        if (roleJSON) return m.reply(messages.roles.RoleDejaPresent).catch(()=>{});
        m.channel.send('Ajout du rôle : ' + role.toString() + ' au rôle menu.\n' + messages.roles.AjoutezEmote).then(m=>{
            const cr = m.createReactionCollector({filter: (r, u)=>u.id==user.id, max: 1, time: 60000});
            cr.on('end', collects=>{
                if (collects.size == 0)
                    m.channel.send(messages.Expire).catch(()=>{});
            });
            cr.on('collect', async (r, u)=>{
                var emote = await r.message.guild.emojis.fetch(r.emoji.id).catch(()=>{});
                if (!emote) return m.reply(messages.roles.InvalidEmote).catch(()=>{});
                var emoteJSON = roles.roles.find(e=>e.emote==r.emoji.name);
                if (emoteJSON) return m.reply(messages.roles.EmoteDejaPresent).catch(()=>{});
                roles.roles.push({
                    emote: r.emoji.name,
                    idRole: role.id
                });
                fs.writeFileSync(dir_roles, JSON.stringify(roles));
                require('./update.js')(m.guild, m, false);
                m.reply(messages.roles.RoleAjouter).catch(()=>{});
            });
        });
    });
}
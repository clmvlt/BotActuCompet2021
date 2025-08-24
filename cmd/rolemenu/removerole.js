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
    m.channel.send(messages.roles.MentionezLeRoleRemove);
    var user = m.author;

    const collector = m.channel.createMessageCollector({filter: msg=>msg.author.id==user.id, max: 1, time: 60000});
    collector.on('end', collects=>{
        if (collects.size == 0)
            m.channel.send(messages.Expire).catch(()=>{});
    });
    collector.on('collect', async m=>{
        var roleId = m?.content?.replace('<@&', '').replace('>', '');
        var role = roles.roles.find(r=>r.idRole==roleId);
        if (!role) return m.reply(messages.RoleIntrouvable).catch(()=>{});
        var roleJSON = roles.roles.find(r=>r.idRole==roleId);
        if (!roleJSON) return m.reply(messages.roles.RoleNonPresent).catch(()=>{});
        var i = roles.roles.indexOf(roleJSON);
        roles.roles.splice(i, 1);
        fs.writeFileSync(dir_roles, JSON.stringify(roles));
        require('./update.js')(m.guild, m, false);
        m.reply(messages.roles.RoleRetire).catch(()=>{});
    });
}
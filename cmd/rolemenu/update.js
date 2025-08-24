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
module.exports = async function(guild, m, send = true) {
    guild.channels.fetch(roles.config.rolesMessageChannel).then(channel=>{
        const embed = new MessageEmbed();
        embed.setAuthor({
            name: guild.name+' | Rôles',
            iconURL: guild.iconURL()
        });
        roles.roles.forEach(role=>{
            embed.setDescription((embed.description ? embed.description : "") +`\n${role.emote}・<@&${role.idRole}>`)
        });
        if (embed.description == null || embed.description == 'null') embed.setDescription('Aucuns rôles.')
        embed.setDescription(embed.description+'\n\n*Cliquez sur une réaction pour prendre un rôle.\nEnlevez là si vous n\'en voulez plus.*')
        embed.setColor(config.embeds.roles.color);
        channel.messages.fetch(roles.config.rolesMessageId).then(m=>{
            m.edit({
                embeds: [embed]
            });
            m.reactions.removeAll();
            roles.roles.forEach(role=>{
                m.react(role.emote);
            });
        }).catch((e)=>{
            channel.send({
                embeds: [embed]
            }).then(m=>{
                roles.config.rolesMessageId = m.id;
                fs.writeFileSync(dir_roles, JSON.stringify(roles));
                roles.roles.forEach(role=>{
                    m.react(role.emote);
                })
            });
        })
    }).catch(()=>{
        if (send) m.reply(messages.Erreur);
    }).then(()=>{
        if (send) m.reply(messages.Fait);
    });
}
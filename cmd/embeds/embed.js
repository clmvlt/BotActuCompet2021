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
    const embed = new MessageEmbed();
    embed.setAuthor({
        name: m.client.user.username,
        iconURL: m.client.user.avatarURL()
    })
    embed.setColor(config.embeds.embed.color);
    m.channel.send({
        embeds: [embed],
        content: 'Entrez le titre du embed : (`none` pour ne pas mettre de titre.)'
    }).then(msg=>{
        const collector = msg.channel.createMessageCollector({filter: m=>m.author.id==user.id, max: 1});
        collector.on('end', collects=>{
            if (collects.size == 0)
                msg.delete().catch(()=>{});
        });
        collector.on('collect', m => {
            if (m.content == null) return;
            if (m.content.toLowerCase() != "none") {
                embed.setTitle(m.content);
            }
            m.delete();
            msg.edit({
                embeds:[embed],
                content: 'Entrez le contenu du embed : (`none` pour ne pas en mettre.)'
            }).then(m=>{
                const collector = msg.channel.createMessageCollector({filter: m=>m.author.id==user.id, max: 1});
                collector.on('end', collects=>{
                    if (collects.size == 0)
                        msg.delete().catch(()=>{});
                });
                collector.on('collect', m => {
                    if (m.content == null) return;
                    if (m.content.toLowerCase() != "none") {
                        embed.setDescription(m.content);
                    }
                    m.delete();
                    msg.edit({
                        embeds:[embed],
                        content: null
                    });
                })
            });
        })
    });
    m.delete().catch(()=>{});
}
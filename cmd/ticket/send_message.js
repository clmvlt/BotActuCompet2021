const { Message, Client, MessageEmbed } = require("discord.js");
const tickets = require('../../data/tickets.json');
const messages = require('../../data/messages.json');
const config = require('../../data/config.json');

/**
 * @param {Message} m 
 */
module.exports = async function(m) {
    const embedTicket = new MessageEmbed();
    embedTicket.setAuthor({
        name: m.guild.name + " | Créer un ticket",
        iconURL: m.guild.iconURL()
    });
    embedTicket.setDescription(
        tickets.config.messageContent
    );
    embedTicket.setColor(config.embeds.tickets.color);

    m.guild.channels.fetch(tickets.config.ticketMessageChannel).then(channel=>{
        channel.send({
            embeds: [embedTicket]
        }).then(m=>{
            tickets.subjectsList.forEach(subject=>{
                m.react(subject.emote);
            });
        }).catch(()=>{});
    }).catch(()=>{
        m.reply(messages.ChannelIntrouvable).catch(()=>{});
    });

    m.reply(messages.Fait).catch(()=>{});
}
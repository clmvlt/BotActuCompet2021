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
    var ticket = tickets.tickets.find(ticket=>ticket.channelId==m.channelId);
    if (!ticket) {
        return m.reply(messages.ChannelIntrouvable);
    }
    if (ticket.handleder != 'none')
        return m.reply(messages.tickets.DejaClaim).catch(()=>{});
    ticket.handleder = m.author.id;
    fs.writeFileSync(dir_tickets, JSON.stringify(tickets));
    var user = await m.guild.members.fetch(ticket.authorId);
    var d = new Date(ticket.createdAt);
    const embedTicketInfo = new MessageEmbed();
    embedTicketInfo.setTitle("Ticket claim")
    embedTicketInfo.setThumbnail(user?.user.avatarURL());
    embedTicketInfo.setColor(config.embeds.tickets.color)
    embedTicketInfo.setFooter({
        text: "Ticket | Créé: " + `${d.getDate()}/${d.getMonth() + 1}/${d.getFullYear()}, ` + d.getHours() + "h" + d.getMinutes() + " | " + m.guild.name
    });
    embedTicketInfo.setDescription(
        `Auteur: <@${ticket.authorId}>\nModérateur: ${ticket.handleder == 'none' ? 'Aucun' : `<@${ticket.handleder}>`}\nSujet: ${ticket.type}`
    );
    m.reply({
        embeds: [embedTicketInfo]
    }).catch(()=>{});
}
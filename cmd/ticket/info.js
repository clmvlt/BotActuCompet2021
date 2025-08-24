const { Message, Client, MessageEmbed } = require("discord.js");
const tickets = require('../../data/tickets.json');
const messages = require('../../data/messages.json');
const config = require('../../data/config.json');

/**
 * @param {Message} m 
 */
module.exports = async function(m) {
    var ticket = tickets.tickets.find(ticket=>ticket.channelId==m.channelId);
    if (!ticket) {
        return m.reply(messages.ChannelIntrouvable);
    }
    var user = await m.guild.members.fetch(ticket.authorId);
    var d = new Date(ticket.createdAt);
    const embedTicketInfo = new MessageEmbed();
    embedTicketInfo.setTitle("Ticket info")
    embedTicketInfo.setThumbnail(user?.user.avatarURL());
    embedTicketInfo.setColor(config.embeds.tickets.color)
    embedTicketInfo.setFooter({
        text: "Ticket | Créé: " + `${d.getDate() < 10 ? "0"+d.getDate() : d.getDate()}/${(d.getMonth() + 1) < 10 ? "0"+(d.getMonth() + 1) : (d.getMonth() + 1)}/${d.getFullYear()} à ${d.getHours()}h${d.getMinutes() < 10 ? "0"+d.getMinutes():d.getMinutes()}` + " | " + m.guild.name
    });
    embedTicketInfo.setDescription(
        `Auteur: <@${ticket.authorId}>\nModérateur: ${ticket.handleder == 'none' ? 'Aucun' : `<@${ticket.handleder}>`}\nSujet: ${ticket.type}`
    );
    m.reply({
        embeds: [embedTicketInfo]
    }).catch(()=>{});
}
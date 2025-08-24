const { Message, Client, MessageEmbed } = require("discord.js");
const tickets = require('../../data/tickets.json');
const dir_tickets = './data/tickets.json';
const messages = require('../../data/messages.json');
const fs = require('fs');
const config = require('../../data/config.json');

/**
 * @param {Message} m 
 */
module.exports = async function(m) {
    if (!m.member.permissions.has('MANAGE_MESSAGES')) return m.reply(messages.PermissionsInsufisantes).catch(()=>{});
    var ticket = tickets.tickets.find(ticket=>ticket.channelId==m.channelId);
    if (!ticket) {
        return m.reply(messages.ChannelIntrouvable);
    }
    var i = tickets.tickets.indexOf(ticket);
    if (i<0) return;
    tickets.tickets.splice(i, 1);
    fs.writeFileSync(dir_tickets, JSON.stringify(tickets));
    m.channel.delete();
}
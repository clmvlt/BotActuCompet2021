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
    var args = m.content.split(' ');
    args?.shift();
    args?.shift();
    var subject = args?.join(' ');
    if (!subject) return m.reply(messages.tickets.SujetIncorrecte.replace('$prefix', config.prefix)).catch(()=>{});
    ticket.type = subject;
    fs.writeFileSync(dir_tickets, JSON.stringify(tickets));
    m.reply(messages.Fait).catch(()=>{});
}
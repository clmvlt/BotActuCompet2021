const { Message, Client, MessageEmbed } = require("discord.js");
const tickets = require('../../data/tickets.json');
const dir_tickets = "./data/tickets.json";
const messages = require('../../data/messages.json');
const config = require('../../data/config.json');
const fs = require('fs');

/**
 * @param {Message} m 
 */
module.exports = async function(m) {
    m.channel.send(messages.tickets.EnvoieNouveauContenu).catch(()=>{return;});
    const filter = msg => msg.author.id === m.author.id;

    const collector = m.channel.createMessageCollector({ filter, time: 240_000, max: 1 });

    collector.on('collect', async m => { 
        if (m.content == null) return m.reply(messages.Erreur).catch(()=>{});
        tickets.config.messageContent = m.content;
        fs.writeFileSync(dir_tickets, JSON.stringify(tickets));
        m.reply(messages.tickets.MessageTicketModifie.replace('$prefix', config.prefix));
    });
}
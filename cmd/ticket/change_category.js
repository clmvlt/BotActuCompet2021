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
    m.channel.send(messages.tickets.MentionnezLaCategorie).catch(()=>{return;});
    const filter = msg => msg.author.id === m.author.id;

    const collector = m.channel.createMessageCollector({ filter, time: 240_000, max: 1 });

    collector.on('collect', async m => { 
        if (m.content == null) return m.reply(messages.Erreur).catch(()=>{});
        var channelId = m.content.replace('<', '').replace('>', '').replace('#', '');
        var channel = await m.guild.channels.fetch(channelId).catch(()=>{});

        if (channel == null) return m.reply(messages.ChannelIntrouvable).catch(()=>{});
        if (channel.type != "GUILD_CATEGORY") return m.reply(messages.ChannelIntrouvable).catch(()=>{});

        tickets.config.ticketCategory = channelId;
        fs.writeFileSync(dir_tickets, JSON.stringify(tickets));
        m.reply(messages.tickets.CategorieTicketModifie.replace('$category', channel.name));
    });
}
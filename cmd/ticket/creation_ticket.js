const { Message, Client, MessageEmbed, User, Guild } = require("discord.js");
const tickets = require('../../data/tickets.json');
const fs = require('fs');
const dir_tickets = './data/tickets.json';
const messages = require('../../data/messages.json');
const config = require('../../data/config.json');

class subject {
    emote; type;
}

/**
 * @param {User} user
 * @param {subject} subject
 * @param {Guild} guild
 */
module.exports = async function(user, subject, guild) {
    var channel = await guild.channels.create('ticket-'+user.username, {
        parent: tickets.config.ticketCategory,
        permissionOverwrites: [{
            id: guild.roles.everyone,
            allow: ['SEND_MESSAGES'],
            deny: ['VIEW_CHANNEL']
        }]
    });

    tickets.config.modRoles.forEach(async roleId=>{
        var role = await guild.roles.fetch(roleId).catch(()=>{});
        if (role!=null) {
            channel.permissionOverwrites.create(role, { VIEW_CHANNEL: true });
        }
    })

    tickets.nbTickets++;
    tickets.tickets.push({
        authorId: user.id,
        handleder: "none",
        id: tickets.nbTickets++,
        type: subject.type,
        channelId: channel.id,
        createdAt: Date.now()
    });
    fs.writeFileSync(dir_tickets, JSON.stringify(tickets));

    var d = new Date(Date.now());
    const embedTicket = new MessageEmbed();
    embedTicket.setAuthor({
        name: "Ticket : " + subject.type,
        iconURL: guild.iconURL()
    })
    embedTicket.setDescription('Auteur du ticket : <@' + user.id + ">");
    embedTicket.setThumbnail(user.avatarURL());
    embedTicket.setFooter({
        text: "Ticket | Créé: " + d.getHours() + "h" + d.getMinutes() + " | " + guild.name
    });
    embedTicket.setColor(config.embeds.tickets.color);

    channel.send({
        embeds: [embedTicket]
    });
}
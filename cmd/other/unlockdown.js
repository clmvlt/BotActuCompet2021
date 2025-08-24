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
    m.channel.permissionOverwrites.create(m.guild.roles.everyone, {
        SEND_MESSAGES: true
    });
    m.reply(messages.SalonUnlock);
}
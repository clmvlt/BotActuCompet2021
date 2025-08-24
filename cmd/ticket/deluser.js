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
    var user = m.mentions.members.first();
    var args = m.content.split(' ');
    args?.shift();
    args?.shift();
    var nomuser = args?.join(' ');
    if (!nomuser) return m.reply(messages.UtilisateurIntrouvable).catch(()=>{});
    var users = await m.guild.members.fetch();
    if (!user) user = users.find(u=>u.user.id == nomuser?.toLowerCase());
    if (!user) user = users.find(u=>u.user.tag?.toLowerCase() == nomuser?.toLowerCase());
    if (!user) user = users.find(u=>u.nickname?.toLowerCase() == nomuser?.toLowerCase());
    if (!user) user = users.find(u=>u.user.username?.toLowerCase() == nomuser?.toLowerCase());
    if (!user) return m.reply(messages.UtilisateurIntrouvable).catch(()=>{});
    m.channel.permissionOverwrites.create(user.id, {
        VIEW_CHANNEL: false
    });
    m.reply(messages.tickets.UtilisateurRetire.replace('$user', user.user.toString())).catch(()=>{});
}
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
    if (!m.member.permissions.has('BAN_MEMBERS')) return m.reply(messages.PermissionsInsufisantes).catch(()=>{});
    var user = m.mentions.members.first();
    var args = m.content.split(' ');
    args?.shift();
    var nomuser = args[0];
    if (!nomuser) return m.reply(messages.UtilisateurIntrouvable).catch(()=>{});
    var users = await m.guild.members.fetch();
    if (!user) user = users.find(u=>u.user.id == nomuser?.toLowerCase());
    if (!user) user = users.find(u=>u.user.tag?.toLowerCase() == nomuser?.toLowerCase());
    if (!user) user = users.find(u=>u.nickname?.toLowerCase() == nomuser?.toLowerCase());
    if (!user) user = users.find(u=>u.user.username?.toLowerCase() == nomuser?.toLowerCase());
    if (!user) return m.reply(messages.UtilisateurIntrouvable).catch(()=>{});
    args.shift();
    var raison = args?.join(' ');
    user.ban({reason: raison}).then(()=>{
        m.reply(messages.mod.UserBanned + (raison ? " Raison : `" + raison + "`" : "")).catch(()=>{});
    }).catch(()=>{
        m.reply(messages.mod.PeuxPasAgir).catch(()=>{});
    })
}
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
    var users = await m.guild.bans.fetch();
    if (!user) user = users.find(u=>u.user.id == nomuser?.toLowerCase());
    if (!user) user = users.find(u=>u.user.tag?.toLowerCase() == nomuser?.toLowerCase());
    if (!user) user = users.find(u=>u.user.username?.toLowerCase() == nomuser?.toLowerCase());
    if (!user) return m.reply(messages.mod.UserNonBan).catch(()=>{});
    
    var bannedUser = users.find(ban=>ban.user.id==user.user.id);
    if (!bannedUser) return m.reply(messages.mod.UserNonBan).catch(()=>{});

    m.guild.members.unban(bannedUser.user).then(()=>{
        m.reply(messages.mod.UserUnbanned).catch(()=>{});
    }).catch(()=>{
        m.reply(messages.mod.UserNonBan).catch(()=>{});
    })
}
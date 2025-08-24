const { Message, Client, MessageEmbed } = require("discord.js");
const tickets = require('../../data/tickets.json');
const messages = require('../../data/messages.json');
const config = require('../../data/config.json');
const fs = require('fs');

const dir_tickets = './data/tickets.json';

const mod = new (require('./gestion_mutes'));

/**
 * @param {Message} m 
 */
module.exports = async function(m) {
    if (!m.member.permissions.has('KICK_MEMBERS')) return m.reply(messages.PermissionsInsufisantes).catch(()=>{});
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

    var list = mod.avertList(user);
    var desc = "";
    list.forEach(a=>{
        var d = new Date(a.date)
        desc += `\n\n_Le ${d.getDate() < 10 ? "0"+d.getDate() : d.getDate()}/${(d.getMonth() + 1) < 10 ? "0"+(d.getMonth() + 1) : (d.getMonth() + 1)}/${d.getFullYear()} à ${d.getHours()}h${d.getMinutes() < 10 ? "0"+d.getMinutes():d.getMinutes()}_ par <@${a.averter}> pour \`${a.raison}\``;
    });

    const avertEmbed = new MessageEmbed();
    avertEmbed.setAuthor({
        name: m.guild.name+' | Avert List',
        iconURL: m.guild.iconURL()
    });
    avertEmbed.setColor(config.embeds.mod.avertList);
    avertEmbed.setDescription(
        desc == "" ? "Aucuns avertissements." : desc 
    )

    m.reply({embeds:[avertEmbed]});
}
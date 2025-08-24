const { Message, Client, MessageEmbed } = require("discord.js");
const tickets = require('../../data/tickets.json');
const messages = require('../../data/messages.json');
const config = require('../../data/config.json');
const fs = require('fs');
const { stringToTime } = require('string-to-time');

const dir_tickets = './data/tickets.json';
const template = " `" + config.prefix + "tempmute user durée(format: 2d | 4h | 30m) raison(optionnelle)`"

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
    args.shift();
    var temp = args[0];
    if (!temp) return m.reply(messages.mod.InvalidTime + template)
    args?.shift();
    var raison = args?.join(' ');
    if (!raison) raison = "Aucune"

    var duree = 0;
    var time = stringToTime(temp);
    duree += time.d * 86400000;
    duree += time.h * 3600000;
    duree += time.m * 60000;

    const muteEmbed = new MessageEmbed();
    muteEmbed.setAuthor({
        name: m.guild.name+' | Mute',
        iconURL: m.guild.iconURL()
    });
    
    var mute = await mod.mute(user, m.member, Date.now() + duree, raison);
    switch (mute) {
        case 0:
            muteEmbed.setColor(config.embeds.mod.notMuteColor);
            muteEmbed.setDescription(messages.mod.DejaMute);
            m.reply({embeds:[muteEmbed]}).catch(()=>{});
            break;
        case 1:
            muteEmbed.setColor(config.embeds.mod.muteColor);
            muteEmbed.setDescription(messages.mod.UserMuted + `\n**Durée : **\`${time.d} jours, ${time.h} heures, ${time.m} minutes\`\n**Raison : **${raison}`);
            m.reply({embeds:[muteEmbed]}).catch(()=>{});
            break;
        case 2:
            muteEmbed.setColor(config.embeds.mod.notMuteColor);
            muteEmbed.setDescription(messages.mod.PeuxPasAgir);
            m.reply({embeds:[muteEmbed]}).catch(()=>{});
            break;
    }
}
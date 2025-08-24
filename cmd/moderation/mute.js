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
    args.shift();
    var raison = args?.join(' ');
    if (!raison) raison = "Aucune"

    const muteEmbed = new MessageEmbed();
    muteEmbed.setAuthor({
        name: m.guild.name+' | Mute',
        iconURL: m.guild.iconURL()
    });
    
    var mute = await mod.mute(user, m.member, -1, raison);
    switch (mute) {
        case 0:
            muteEmbed.setColor(config.embeds.mod.notMuteColor);
            muteEmbed.setDescription(messages.mod.DejaMute);
            m.reply({embeds:[muteEmbed]}).catch(()=>{});
            break;
        case 1:
            muteEmbed.setColor(config.embeds.mod.muteColor);
            muteEmbed.setDescription(messages.mod.UserMuted + `\n**Raison : **${raison}`);
            m.reply({embeds:[muteEmbed]}).catch(()=>{});
            break;
        case 2:
            muteEmbed.setColor(config.embeds.mod.notMuteColor);
            muteEmbed.setDescription(messages.mod.PeuxPasAgir);
            m.reply({embeds:[muteEmbed]}).catch(()=>{});
            break;
    }
}
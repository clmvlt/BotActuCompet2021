const { Message, Client, MessageEmbed } = require("discord.js");
const tickets = require('./../../data/tickets.json');
const messages = require('./../../data/messages.json');
const config = require('./../../data/config.json');
const { stringToTime } = require('string-to-time');
const fs = require('fs');
const giveaway = require('./../../data/giveaway.json');
const dir_giveaway = './data/giveaway.json';

const template = config.prefix+"reroll [message id]";

/**
 * @param {Message} m 
 */
module.exports = async function(m) {
    if (!m.member.permissions.has('MANAGE_MESSAGES')) return m.reply(messages.PermissionsInsufisantes).catch(()=>{});
    var args = m.content.split(' ');
    var msgId = args[1];
    var g = giveaway.find(g=>g.msgId==msgId);
    if (!g) return m.reply(messages.giveaway.GAIntrouvable+`\nCommande : \`${template}\``);

    m.guild.channels.fetch(g.channelId).then(channel=>{
        channel.messages.fetch(g.msgId).then(m=>{
            var vainqueurs = [];
            if (g.participants.length < g.nbVainqueurs) {
                vainqueurs = g.participants;
            } else {
                for (var i = 0; i<g.nbVainqueurs; i++) {
                    do {
                        var rdm = Math.floor(Math.random() * g.participants.length);
                        var userId = g.participants[rdm];
                    } while (vainqueurs.find(id=>id==userId));
                    vainqueurs.push(userId);
                }
            }
            channel.send('GG <@' + vainqueurs.join('>, <@') + '> ! Vous remportez `'+g.gains+'`.');
        });
    })
}
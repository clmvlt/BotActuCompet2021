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
    const embed = new MessageEmbed();
    embed.setColor(config.embeds.giveaway.color);
    embed.setAuthor({
        name: m.guild.name+' | Help',
        iconURL: m.guild.iconURL()
    });

    var help = "**Divers**" +
    "\n"+config.prefix+"serverinfo : `Infos sur le serveur.`"+
    "\n"+config.prefix+"ping : `Infos sur le ping du bot.`"+
    "\n"+config.prefix+"lock/"+config.prefix+"lockdown: `Fermer un channel`"+
    "\n"+config.prefix+"unlock/"+config.prefix+"unlockdown: `Ouvrir un channel`"+
    "\n"+config.prefix+"help: `Ouvrir le menu des commandes.`"+
    "\n"+config.prefix+"embed: `Créer un embed.`"+
    "\n"+
    "\n**Tickets:**"+
    "\n"+config.prefix+"ticket info : `Info sur le ticket`"+
    "\n"+config.prefix+"ticket claim : `Claim un ticket`"+
    "\n"+config.prefix+"ticket send_message : `Envoyer le message pour créer un ticket`"+
    "\n"+config.prefix+"ticket change_message : `Changer le contenu du message du ticket`"+
    "\n"+config.prefix+"ticket change_channel : `Changer le salon avec le message pour créer un ticket`"+
    "\n"+config.prefix+"ticket change_category : `Changer la categorie dans laquelle les tickets sont créés`"+
    "\n"+config.prefix+"close : `Fermer un ticket`"+
    "\n"+config.prefix+"ticket adduser : `Ajouter un utilisateur au ticket`"+
    "\n"+config.prefix+"ticket deluser : `Retirer un utilisateur d'un ticket`"+
    "\n"+config.prefix+"ticket subject : `Ajouter / Modifier le sujet d'un ticket`"+
    "\n"+config.prefix+"ticket addsubject : `Ajouter un sujet de ticket`"+
    "\n"+config.prefix+"ticket removesubject : `Retirer un sujet de ticket`"+
    "\n"+
    "\n**Sondages**"+
    "\n"+config.prefix+"sondage : `Lancer un sondage`"+
    "\n"+
    "\n**RoleMenu** (alise : `"+config.prefix+"rm` et `"+config.prefix+"rolemenu`)"+
    "\n"+config.prefix+"rolemenu update : `Update/Envoyer le message du rolemenu.`"+
    "\n"+config.prefix+"rolemenu addrole : `Ajouter un rôle au rolemenu`"+
    "\n"+config.prefix+"rolemenu removerole: `Retirer un rôle du rolemenu`"+
    "\n"+config.prefix+"rolemenu change_channel : `Changer le salon du rolemenu`"+
    "\n"+
    "\n**Giveaway** (alise : `"+config.prefix+"ga` et `"+config.prefix+"giveaway`)"+
    "\n"+config.prefix+"giveaway : `Créer un giveaway`"+
    "\n"+config.prefix+"reroll/"+config.prefix+"rr : `Reroll un giveaway`" +
    "\n"+
    "\n"+"**Modération**"+
    "\n"+
    "\n"+config.prefix+"mute : `Rendre muet un utilisateur.`"+
    "\n"+config.prefix+"tempmute : `Rendre temporairement muet un utilisateur.`"+
    "\n"+config.prefix+"unmute : `Redonner la parole d'un utilisateur.`"+
    "\n"+config.prefix+"ban : `Bannir un utilisateur.`"+
    "\n"+config.prefix+"kick : `Kick un utilisateur.`"+
    "\n"+config.prefix+"avert : `Avertir un utilisateur.`"+
    "\n"+config.prefix+"avertlist : `Liste des avertissemnts d'un utilisateur.`"+
    "\n"+config.prefix+"avertclear : `Retirer tous les avertissements d'un utilisateur.`"

    embed.setDescription(help);
    m.reply({
        embeds:[embed]
    }).catch(()=>{});
}
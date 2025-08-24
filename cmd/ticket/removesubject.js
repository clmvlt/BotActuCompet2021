const { Message, Client, MessageEmbed } = require("discord.js");
const tickets = require('../../data/tickets.json');
const dir_tickets = "./data/tickets.json";
const messages = require('../../data/messages.json');
const config = require('../../data/config.json');
const fs = require('fs');

/**
 * @param {Message} m 
 */
module.exports = function(m) {
    var subjects = "Cliquez sur l'émoji du sujet a retirer.\n";
    tickets.subjectsList.forEach(sub=>{
        subjects += sub.emote + " - " +sub.type + "\n"
    });
    var user = m.author;
    m.channel.send(subjects).then(m=>{
        tickets.subjectsList.forEach(sub=>{
            m.react(sub.emote);
        });
        const collectorReacts = m.createReactionCollector({filter: (r, u)=>u.id==user.id, max: 1});
            collectorReacts.on('collect', (r, u)=>{
                var i = tickets.subjectsList.flatMap(t=>t.emote).indexOf(r.emoji.name);
                if (i<0) return m.reply("Emoji invalide.").catch(()=>{});
                tickets.subjectsList.splice(i, 1);
                fs.writeFileSync(dir_tickets, JSON.stringify(tickets));
                m.channel.send(messages.tickets.SubjectsTicketModifie.replace('$prefix', config.prefix));
            })
    });
}
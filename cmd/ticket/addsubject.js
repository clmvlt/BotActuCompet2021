const { Message, Client, MessageEmbed } = require("discord.js");
const tickets = require('../../data/tickets.json');
const dir_tickets = "./data/tickets.json";
const messages = require('../../data/messages.json');
const config = require('../../data/config.json');
const fs = require('fs');

/**
 * @param {Message} m 
 */
module.exports = async function(m) {
    m.channel.send(messages.tickets.EnvoieSubjectAdd).catch(()=>{return;});
    const filter = msg => msg.author.id === m.author.id;
    var user = m.author;

    const collector = m.channel.createMessageCollector({ filter, time: 240_000, max: 1 });

    var subject, react;
    collector.on('collect', async m => { 
        if (m.content == null) return m.reply(messages.Erreur).catch(()=>{});
        subject = m.content;
        m.channel.send(messages.tickets.AddReact).then(m=>{
            const collectorReacts = m.createReactionCollector({filter: (r, u)=>u.id==user.id, max: 1});
            collectorReacts.on('collect', (r, u)=>{
                m.react(r.emoji.name).catch(()=>{
                    m.channel.send('Emoji invalide.');
                }).then(()=>{
                    tickets.subjectsList.push({
                        emote: r.emoji.name,
                        type: subject
                    });
                    fs.writeFileSync(dir_tickets, JSON.stringify(tickets));
                    m.channel.send(messages.tickets.SubjectsTicketModifie.replace('$prefix', config.prefix));
                });
            })
        });
    });
}
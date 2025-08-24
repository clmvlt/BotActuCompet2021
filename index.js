const {Client, Intents, Discord} = require('discord.js');
const config = require('./data/config.json');
const tickets = require('./data/tickets.json');
const roles = require('./data/roles.json');
const moderation = require('./data/moderation.json');
const giveaway = require('./data/giveaway.json');
const dir_giveaway = './data/giveaway.json';
const dir_mod = './data/moderation.json';
const fs = require('fs');

const intents = ["GUILDS", "GUILD_MEMBERS", "GUILD_MESSAGES", "DIRECT_MESSAGES", "GUILD_PRESENCES", "GUILD_MESSAGE_REACTIONS", "GUILD_EMOJIS_AND_STICKERS"]
const client = new Client({ intents, partials: ['MESSAGE', 'CHANNEL', 'REACTION'] });

client.on('ready', async () => {
    client.user.setActivity({
        type: "WATCHING",
        name: `${config.prefix}help`
    });
    console.log('Ready!');
    
    const mod = new (require('./cmd/moderation/gestion_mutes'));
    var guild = await client.guilds.fetch(config.guildId);
    setInterval(() => {
        giveaway.forEach(g=>{
            if ((g.debut + g.duree) < Date.now() && !g.ended) {
                g.ended = true;
                fs.writeFileSync(dir_giveaway, JSON.stringify(giveaway));
                client.guilds.fetch(config.guildId).then(guild=>{
                    guild.channels.fetch(g.channelId).then(async channel=>{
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
                });
            }
        })
        moderation.mutes.forEach(async mute=>{
            var member = await guild.members.fetch(mute.muted);
            if (!member) return;
            if (mute.time > 0 && mute.time < Date.now()) {
                mod.unmute(member);
            }
        });
    }, 2000);
});

client.on('messageCreate', async (m) => {
    if (m == null || m.author.bot || !m.content.startsWith(config.prefix) || m.stickers.size > 0) return;
    var args = m.content.split(' '), cmd = args[0]?.slice(1, args[0]?.length);
    
    switch (cmd) {
        case "ping": require('./cmd/other/ping')(m, client); break;
        case "serverinfo": require('./cmd/other/serverinfo')(m, client); break;
        case "sondage": require('./cmd/other/sondage')(m, client); break;
        case "ticket": require('./cmd/ticket/ticket')(m); break;
        case "rm": case "rolemenu": require('./cmd/rolemenu/rolemenu.js')(m); break;
        case "close": require('./cmd/ticket/close')(m); break;
        case "lock": case "lockdown": require('./cmd/other/lockdown')(m); break;
        case "unlock": case "unlockdown": require('./cmd/other/unlockdown')(m); break;
        case "ga": case "giveaway": require('./cmd/giveaway/giveaway')(m); break;
        case "rr": case "reroll": require('./cmd/giveaway/reroll')(m); break;
        case "h": case "help": case "aide":case "?": require('./cmd/other/help')(m); break;
        case "kick": require('./cmd/moderation/kick')(m); break;
        case "ban": require('./cmd/moderation/ban')(m); break;
        case "unban": require('./cmd/moderation/unban')(m); break;
        case "mute": require('./cmd/moderation/mute')(m); break;
        case "unmute": require('./cmd/moderation/unmute')(m); break;
        case "tempmute": require('./cmd/moderation/tempmute')(m); break;
        case "avert": require('./cmd/moderation/avert')(m); break;
        case "avertlist": require('./cmd/moderation/avertlist')(m); break;
        case "avertclear": require('./cmd/moderation/avertclear')(m); break;
        case "embed": require('./cmd/embeds/embed')(m); break;
    }
});

client.on('messageReactionAdd', async (reaction, user) =>{
    if (reaction.message.partial) await reaction.message.fetch();
    if (user.partial) await user.fetch();
    if (user.bot) return;
    if (reaction.message.channelId == tickets.config.ticketMessageChannel) {
        if (tickets.subjectsList.find(subject=>subject.emote==reaction.emoji.name)) {
            require('./cmd/ticket/creation_ticket')(user, tickets.subjectsList.find(subject=>subject.emote==reaction.emoji.name), reaction.message.guild);
        } else {
            reaction.remove();
        }
    }
})

process.on('unhandledRejection', error => {
    console.log('---------------------------------------');
	console.error(error);
    console.log('---------------------------------------');
});

client.on('messageReactionAdd', async (r, user) =>{
    if (!user.bot && r.message.id==roles.config.rolesMessageId) {
        var roleJSON = roles.roles.find(role=>role.emote==r.emoji.name);
        var role = await r.message.guild.roles.fetch(roleJSON?.idRole).catch(()=>{}).catch(()=>{console.log(roleJSON.idRole + ' : Role introuve.')});
        var member = await r.message.guild.members.fetch(user.id).catch(()=>{});
        if (!role || !member) return;
        await member.roles.add(role).catch(()=>{});
    }
    if (!user.bot && giveaway.find(g=>g.msgId==r.message.id)) {
        if (giveaway.find(g=>g.msgId==r.message.id).ended) return;
        giveaway.find(g=>g.msgId==r.message.id).participants.push(user.id);
        fs.writeFileSync(dir_giveaway, JSON.stringify(giveaway));
    }
});

client.on('messageReactionRemove', async (r, user) =>{
    if (!user.bot && r.message.id==roles.config.rolesMessageId) {
        if (!r.me) return;
        var roleJSON = roles.roles.find(role=>role.emote==r.emoji.name);
        var role = await r.message.guild.roles.fetch(roleJSON?.idRole).catch(()=>{console.log(roleJSON.idRole + ' : Role introuve.')});
        var member = await r.message.guild.members.fetch(user.id).catch(()=>{});
        if (!role || !member) return;
        member.roles.remove(role).catch(()=>{});
    }
    if (!user.bot && giveaway.find(g=>g.msgId==r.message.id)) {
        if (giveaway.find(g=>g.msgId==r.message.id).ended) return;
        var g = giveaway.find(g=>g.msgId==r.message.id);
        var i = g.participants.indexOf(user.id);
        g.participants.splice(i, 1);
        fs.writeFileSync(dir_giveaway, JSON.stringify(giveaway));
    }
});

client.on('guildMemberUpdate', async (member) =>{
    if (member.partial) await member.fetch();
    client.guilds.fetch(config.guildId).then(async guild=>{
        const mod = new (require('./cmd/moderation/gestion_mutes'));
        var role = await mod.mutedRole(guild);
        if (await mod.isMuted(member) && member.roles.cache.has(role.id)) {
            await mod.unmute(member);
        }
    });
})

client.on('channelCreate', async (c) =>{
    const mod = new (require('./cmd/moderation/gestion_mutes'));
    var role = await mod.mutedRole(c.guild);
    c.permissionOverwrites.create(role, {
        SEND_MESSAGES: false
    }).catch(()=>{});
    c.permissionOverwrites.create(role, {
        SPEAK: false
    }).catch(()=>{});
})

client.login(config.token);
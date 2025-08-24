const { Message, Client, MessageEmbed } = require("discord.js");
const roles = require('../../data/roles.json');
const dir_roles = "./data/roles.json";
const messages = require('../../data/messages.json');
const config = require('../../data/config.json');
const fs = require('fs');

/**
 * @param {Message} m 
 */
module.exports = async function(m) {
    m.channel.send(messages.roles.MentionnezLeSalon).catch(()=>{return;});
    const filter = msg => msg.author.id === m.author.id;

    const collector = m.channel.createMessageCollector({ filter, time: 240_000, max: 1 });

    collector.on('collect', async m => { 
        if (m.content == null) return m.reply(messages.Erreur).catch(()=>{});
        var channelId = m.content.replace('<', '').replace('>', '').replace('#', '');
        var channel = await m.guild.channels.fetch(channelId).catch(()=>{});

        if (channel == null) return m.reply(messages.ChannelIntrouvable).catch(()=>{});
        if (channel.type != "GUILD_TEXT") return m.reply(messages.ChannelIntrouvable).catch(()=>{});

        roles.config.rolesMessageChannel = channelId;
        fs.writeFileSync(dir_roles, JSON.stringify(roles));
        m.reply(messages.roles.ChannelRolesModifie.replace('$salon', channelId).replace('$prefix', config.prefix));
    });
}
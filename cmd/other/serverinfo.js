const { Message, Client, MessageEmbed } = require("discord.js");
const config = require("../../data/config.json");

/**
 * @param {Message} m 
 * @param {Client} client
 */
module.exports = async function(m, client) {
    var members = await m.guild.members.fetch(), bots = members?.filter(member=>member.user.bot)?.size, real = members?.size - bots, d = new Date(m.guild.createdAt);
    const embedSI = new MessageEmbed();
    embedSI.setTitle(config.embeds.serverinfo.title.replace('$servername', m.guild.name));
    embedSI.setColor(config.embeds.serverinfo.color);
    embedSI.setFooter({
        text: `${config.embeds.serverinfo.footer} | ${m.guild.name}`,
        iconURL: m.guild.iconURL()
    });
    embedSI.addFields(
        {
            name: `Créateur`,
            value: `<@${m.guild.ownerId}>`,
            inline: true
        }, 
        {
            name: `Membres`,
            value: `Humains: ${real}, Bots: ${bots}, Total: ${members?.size}`,
            inline: true
        }, 
        {
            name: `Créé le`,
            value: `${d.getDate() < 10 ? "0" + d.getDate() : d.getDate()}/${(d.getMonth() + 1) < 10 ? "0" + (d.getMonth() + 1) : (d.getMonth() + 1)}/${d.getFullYear()} à ${d.getHours()}h${d.getMinutes()}`,
            inline: true
        }, 
        {
            name: `Boosts`,
            value: `Niveau : ${m.guild.premiumTier == "NONE" ? "0" : m.guild.premiumTier.replace('TIER_', '')} (${m.guild.premiumSubscriptionCount} boosts)`,
            inline: true
        }
    );
    m.reply({
        embeds: [embedSI]
    }).catch(()=>{});
}
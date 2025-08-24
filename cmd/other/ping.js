const { Message, Client } = require("discord.js");

/**
 * @param {Message} m 
 * @param {Client} client
 */
module.exports = async function(m, client) {
    m.reply({
        content: `Pong!`
    }).then(msg=>{
        msg.edit({
            content: `Pong! \`${Date.now() - m.createdTimestamp}ms\``
        }).catch(()=>{});
    }).catch(()=>{});
}
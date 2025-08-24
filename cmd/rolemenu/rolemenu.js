const { Message, Client, MessageEmbed } = require("discord.js");
const tickets = require('./../../data/tickets.json');
const messages = require('./../../data/messages.json');
const config = require('./../../data/config.json');

/**
 * @param {Message} m 
 */
module.exports = async function(m) {
    if (!m.member.permissions.has('MANAGE_MESSAGES')) return m.reply(messages.PermissionsInsufisantes).catch(()=>{});
    var list = ["change_channel", "update", 'addrole', 'removerole'];
    var args = m.content.split(' ');
    if (args.length < 2 || !list.find(cmd=>cmd==args[1])) return m.reply(messages.roles.ListSousTypes.replace('$list', list.join(', ')).replace('$prefix', config.prefix)); 
    var type = args[1];

    switch(type) {
        case "change_channel":
            require('./change_channel')(m);
            break;
        case "update":
            require('./update')(m.guild, m);
            break;
        case "addrole":
            require('./addrole')(m);
            break;
        case "removerole":
            require('./removerole')(m);
            break;
    }
}
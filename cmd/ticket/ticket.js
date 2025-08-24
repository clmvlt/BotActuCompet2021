const { Message, Client, MessageEmbed } = require("discord.js");
const tickets = require('./../../data/tickets.json');
const messages = require('./../../data/messages.json');
const config = require('./../../data/config.json');

/**
 * @param {Message} m 
 */
module.exports = async function(m) {
    if (!m.member.permissions.has('MANAGE_MESSAGES')) return m.reply(messages.PermissionsInsufisantes).catch(()=>{});
    var list = ["change_message", "send_message", "change_channel", "change_category", "subject", "claim", "info", "adduser", "deluser", "removesubject", "addsubject"];
    var args = m.content.split(' ');
    if (args.length < 2 || !list.find(cmd=>cmd==args[1])) return m.reply(messages.tickets.ListSousTypes.replace('$list', list.join(', ')).replace('$prefix', config.prefix)); 
    var type = args[1];

    switch(type) {
        case "send_message":
            require('./send_message')(m);
            break;
        case "change_message":
            require('./change_message')(m);
            break;
        case "change_channel":
            require('./change_channel')(m);
            break;
        case "change_category":
            require('./change_category')(m);
            break;
        case "subject":
            require('./subject.js')(m);
            break;
        case "info":
            require('./info.js')(m);
            break;
        case "claim":
            require('./claim.js')(m);
            break;
        case "adduser":
            require('./adduser.js')(m);
            break;
        case "deluser":
            require('./deluser.js')(m);
            break;
        case "addsubject":
            require('./addsubject.js')(m);
            break;
        case "removesubject":
            require('./removesubject.js')(m);
            break;
    }
}
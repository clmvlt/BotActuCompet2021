const { Message, Client, MessageEmbed, GuildMember, Guild, Permissions, Role } = require("discord.js");
const tickets = require('../../data/tickets.json');
const messages = require('../../data/messages.json');
const config = require('../../data/config.json');
const mod = require('../../data/moderation.json');
const fs = require('fs');

const dir_mod = './data/moderation.json';


module.exports = function() {
    /**
     * @param {Guild} guild 
     * @returns {Role}
     */
    this.mutedRole = async function(guild) {
        var role = await guild.roles.fetch(mod.muteRoleId);
        if (!role) role = await guild.roles.create({
            color: "DEFAULT",
            mentionable: false,
            name: "Muted"
        });
        guild.channels.fetch().then(channels=>{
            channels.forEach(c=>{
                c.permissionOverwrites.create(role, {
                    SEND_MESSAGES: false
                }).catch(()=>{});
                c.permissionOverwrites.create(role, {
                    SPEAK: false
                }).catch(()=>{});
            })
        });
        mod.muteRoleId = role.id;
        fs.writeFileSync(dir_mod, JSON.stringify(mod));
        return role;
    }

    /**
     * @param {GuildMember} member 
     * @returns {Boolean}
     */
    this.isMuted = async function(member) {
        var role = await this.mutedRole(member.guild);
        return (mod.mutes.find(m=>m.muted==member.id) != null) || (member.roles.cache.has(role.id));
    }

    /**
     * @param {GuildMember} member 
     * @param {GuildMember} muter 
     * @param {Number} time 
     * @param {String} reason 
     */
    this.mute = async function(member, muter, time, reason) {
        if (await this.isMuted(member)) {
            return 0;
        } else {
            await member.roles.add(await this.mutedRole(member.guild)).catch(()=>{
                return 2;
            })
            mod.mutes.push({
                muted: member.id,
                muter: muter.id,
                time: time,
                reason: reason
            });
            fs.writeFileSync(dir_mod, JSON.stringify(mod));
            return 1;
        }
        // 0 : Déjà mute
        // 2 : Peux pas agir
        // 1 : Mute
    }

    /**
     * @param {GuildMember} member 
     */
    this.unmute = async function(member) {
        if (await this.isMuted(member)) {
            await member.roles.remove(await this.mutedRole(member.guild)).catch(()=>{
                return 2;
            })
            var i = mod.mutes.indexOf(mod.mutes.find(m=>m.muted==member.id));
            mod.mutes.splice(i, 1);
            fs.writeFileSync(dir_mod, JSON.stringify(mod));
            return 1;
        } else {
            return 0;
        }
         // 0 : Pas mute
        // 2 : Peux pas agir
        // 1 : unmute
    }

    /**
     * @param {GuildMember} member 
     * @param {String} reason 
     * @param {GuildMember} averter 
     * @param {Date} date 
     */
     this.avert = function(member, reason, averter, date) {
        mod.averts.push(new avert(date, reason, averter.id, member.id));
        fs.writeFileSync(dir_mod, JSON.stringify(mod));
    }

    /**
     * @param {GuildMember} member 
     */
     this.avertClear = function(member) {
        var list = this.avertList(member);
        list.forEach(/** @param {avert} a */ a=>{
            var i = mod.averts.indexOf(a);
            mod.averts.splice(i, 1);
        });
        fs.writeFileSync(dir_mod, JSON.stringify(mod));
    }

    class avert {
        /**
         * 
         * @param {Date} date 
         * @param {String} raison 
         * @param {String} averter 
         * @param {String} averted 
         */
        constructor(date, raison, averter, averted) {
            this.date = date;
            this.raison = raison;
            this.averter = averter;
            this.averted = averted;
          }
          
    }
    /**
     * @param {GuildMember} member 
     * @return {avert[]}
     */
     this.avertList = function(member) {
        return mod.averts.filter(/** @param {avert} a */ a=>a.averted==member.id);
    }
}

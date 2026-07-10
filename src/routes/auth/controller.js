'use strict';
const crypto = require ('crypto');
const authToken = require ('../../authentication/authToken.js');
const dataTable = 'AUTH';
const dataUser = 'USERAUTH';
module.exports = function (DBInjected) {
    let database = DBInjected;
    if (!database) {
        database = require('../../database/data.js');
    }
    const scryptHash = (password, salt) => {
        return new Promise ((resolve, reject) => {
            crypto.scrypt (password, salt, 64, (err, derivedKey) => {
                if (err) reject (err);
                else resolve (derivedKey.toString ('hex'));
            });
        });
    };
    async function login (user, pass) {
        const data = await database.logQuery (dataTable, user, 'AUTNICKNAME');
        if (!data || !data.AUTPASSWORD) {
            return {
                success: false,
                message: 'Usuario no encontrado'
            };
        }
        const userData = await database.logQuery (dataUser, data.AUTID, 'USEID');
        const [salt, keyStored] = data.AUTPASSWORD.split (':');
        const hashedInput = await scryptHash (pass, salt);
        if (!crypto.timingSafeEqual (Buffer.from (keyStored, 'hex'), Buffer.from (hashedInput, 'hex'))) {
            return {
                success: false,
                message: 'Información inválida'
            };
        }
        const token = authToken.assignToken ({ ...data });
        const userObject = {
            USEID: userData.USEID,
            AUTNICKNAME: data.AUTNICKNAME,
            USENICKNAME: userData.USENICKNAME,
            AUTTOKEN: token
        }
        return userObject;
    }
    async function addOne (data) {
        const authDta = {
            AUTID: data.AUTID
        };
        if (data.AUTNICKNAME) {
            authDta.AUTNICKNAME = data.AUTNICKNAME;
        }
        if (data.AUTPASSWORD) {
            const salt = crypto.randomBytes (16).toString ('hex');
            const hashed = await scryptHash (data.AUTPASSWORD.toString (), salt);
            authDta.AUTPASSWORD = `${salt}:${hashed}`;
        }
        return database.createRow (dataTable, authDta);
    }
    return {
        addOne,
        login
    };
};

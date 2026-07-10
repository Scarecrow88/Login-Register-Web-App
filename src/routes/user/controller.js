'use strict'
const dataTable = 'USERAUTH';
const dataAuth = 'AUTH';
const authToken = require ('../../authentication/authToken.js');
const auth = require ('../auth/databaseIndex.js');
module.exports = function (DBInjected) {
    let database = DBInjected;
    if (!database) {
        database = require ('../../database/data.js');
    }
    function readAll () {
        return database.getAllRows (dataTable);
    }
    function readOne (id) {
        return database.getOneRow (dataTable, id);
    }
    async function addOne (body, params) {
        const userId = parseInt (params) || 0;
        const userSaveObject = {
            USEID: userId,
            USENICKNAME: body.USENICKNAME,
            USEACTIVE: body.USEACTIVE,
        };
        const response = await database.createRow (dataTable, userSaveObject);
        const finalUserId = userId === 0 ? response.insertId : userId;
        if (body.AUTNICKNAME || body.AUTPASSWORD) {
            await auth.addOne({
                AUTID: finalUserId,
                AUTNICKNAME: body.AUTNICKNAME,
                AUTPASSWORD: body.AUTPASSWORD,
            });
        }
        const authData = await database.logQuery (dataAuth, finalUserId, 'AUTID');
        const userData = await database.logQuery (dataTable, finalUserId, 'USEID');
        if (!authData || !userData) {
            return null; // mejor retornar null que string
        }
        if (!authData || !userData) {
            return  {
                success: false,
                message: 'Error'
            };
        }
        const result = {
            USEID: userData.USEID,
            USENICKNAME: userData.USENICKNAME,
            AUTNICKNAME: authData.AUTNICKNAME,
        };
        const token = authToken.assignToken ({ ...authData });
        result.AUTTOKEN = token;
        return result;
    }
    async function deleteOne (body) {
        return database.deleteUser (body);
    }
    return {
        readAll,
        readOne,
        addOne,
        deleteOne
    }
}
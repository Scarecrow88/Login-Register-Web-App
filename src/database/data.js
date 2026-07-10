'use strict'
const mysql = require ('mysql');
const config = require ('../config.js');
const connection = mysql.createConnection ({
    host: config.mysql.host,
    user: config.mysql.user,
    password: config.mysql.password,
    database: config.mysql.database
});
function databaseConnect () {
    connection.connect ((err) => {
        if (err) {
            console.log('[db error]', err);
            setTimeout (databaseConnect, 200)
        }
        else {
            console.log('Database connected');
        }
    });
    connection.on ('error', (err) => {
        console.log('[db error]', err);
        if (err.code === 'PROTOCOL_CONNECTION_LOST') {
            databaseConnect ();
        }
        else {
            throw err;
        }
    })
}
function getAllRows (table) {
    return new Promise ((res, rej) => {
        connection.query (`SELECT * FROM ${table}`, (err, row) => {
            if (err) {
                return rej (err);
            }
            res (row);
        });
    });
}
function getOneRow (table, data) {
    let getId;
    if (table === 'USER') {
        getId = `USEID`;
    }
    if (table === 'AUTH') {
        getId = `AUTID`;
    }
    return new Promise ((res, rej) => {
        connection.query (`SELECT * FROM ${table} WHERE ${getId} = ${data [Object.keys (data) [0]]}`, (err, row) => {
            if (err) {
                return rej (err);
            }
            res (row);
        });
    });
}
function deleteRow (table, data) {
    return new Promise ((res, rej) => {
        connection.query (`DELETE FROM ${table} WHERE ${Object.keys(data) [0]} = ${data [Object.keys (data) [0]]}`, (err, row) => {
            if (err) {
                return rej (err);
            }
            res (row);
        });
    });
}
function createRow (table, data) {
    return new Promise ((res, rej) => {
        connection.query (`INSERT INTO ${table} SET ? ON DUPLICATE KEY UPDATE ?`, [data, data], (err, row) => {
            if (err) {
                return rej (err);
            }
            res (row);
        });
    });
}
function logQuery (table, quer, col) {
    return new Promise ((res, rej) => {
        connection.query (`SELECT * FROM ${table} WHERE ${col} = '${quer}'`, (err, row) => {
            if (err) {
                return rej (err);
            }
            res (row [0]);
        });
    });
}
function deleteUser(userId) {
    return new Promise((resolve, reject) => {
        connection.beginTransaction(err => {
            if (err) return reject(err);
            // Paso 1: Eliminar de AUTH
            const deleteAuthQuery = 'DELETE FROM AUTH WHERE AUTID = ?';
            connection.query(deleteAuthQuery, [userId], (err, result1) => {
                if (err) {
                    return connection.rollback(() => reject(err));
                }
                // Paso 2: Eliminar de USERAUTH
                const deleteUserAuthQuery = 'DELETE FROM USERAUTH WHERE USEID = ?';
                connection.query(deleteUserAuthQuery, [userId], (err, result2) => {
                    if (err) {
                        return connection.rollback(() => reject(err));
                    }
                    // Confirmar la transacción
                    connection.commit(err => {
                        if (err) {
                            return connection.rollback(() => reject(err));
                        }
                        // Todo salió bien
                        resolve({
                            deletedFromAuth: result1.affectedRows,
                            deletedFromUserAuth: result2.affectedRows
                        });
                    });
                });
            });
        });
    });
}

databaseConnect ();
module.exports = {
    getAllRows,
    getOneRow,
    createRow,
    deleteRow,
    logQuery,
    deleteUser
}
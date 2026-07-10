'use strict'
const database = require ('../../database/data.js');
const controller = require ('./controller.js');
module.exports = controller (database);
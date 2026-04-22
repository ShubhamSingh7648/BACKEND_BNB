require('ts-node/register');
require('dotenv').config();

const config = require('./db.config.js').default;

module.exports = config;
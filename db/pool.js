const { Pool } = require('pg');
const { connectionString } = require('pg/lib/defaults');

module.exports = new Pool({
    connectionString: "postgresql://postgres:LAExjbfkYEaUbZVfpMrUqeAypjKnDTLC@yamanote.proxy.rlwy.net:15777/railway"
})
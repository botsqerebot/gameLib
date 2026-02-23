const mariadb = require('mariadb');
const pool = mariadb.createPool({
     host: 'localhost', 
     user:'user', 
     password: '1234',
     connectionLimit: 5,
     database: "my_games"
});


async function query(sql, params) {
  let conn;
  
  try {
	  conn = await pool.getConnection();

	  const res = await conn.query(sql, params);

    return res;
  } catch (err) {
	  throw err;
  } finally {
	  if (conn) conn.release();
  }
}



async function close() {
    await pool.end();
}

module.exports = { query, close };
const db = require("../config/db");

const userModel = {
  findByCredentials: (userKode, password) => {
    return new Promise((resolve, reject) => {
      // Query sesuai field di tabel tuser kamu
      const query = `SELECT USER_KODE, USER_NAMA, user_id FROM tuser WHERE USER_KODE = ? AND USER_PASSWORD = ?`;
      db.query(query, [userKode, password], (err, results) => {
        if (err) reject(err);
        resolve(results);
      });
    });
  },
};

module.exports = userModel;

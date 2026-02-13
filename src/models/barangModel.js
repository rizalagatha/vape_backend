const db = require("../config/db");

const barangModel = {
  getAll: () => {
    return new Promise((resolve, reject) => {
      // Sesuai standar, tampilkan yang aktif saja
      const query = `SELECT * FROM tbarang WHERE brg_isaktif = 1 ORDER BY brg_kode DESC`;
      db.query(query, (err, results) => {
        if (err) reject(err);
        resolve(results);
      });
    });
  },

  create: (data) => {
    return new Promise((resolve, reject) => {
      const query = `INSERT INTO tbarang SET ?`;
      db.query(query, data, (err, result) => {
        if (err) reject(err);
        resolve(result);
      });
    });
  },

  update: (id, data) => {
    return new Promise((resolve, reject) => {
      const query = `UPDATE tbarang SET ? WHERE brg_kode = ?`;
      db.query(query, [data, id], (err, result) => {
        if (err) reject(err);
        resolve(result);
      });
    });
  },

  delete: (id) => {
    return new Promise((resolve, reject) => {
      // Menggunakan soft delete sesuai field brg_isaktif
      const query = `UPDATE tbarang SET brg_isaktif = 0 WHERE brg_kode = ?`;
      db.query(query, [id], (err, result) => {
        if (err) reject(err);
        resolve(result);
      });
    });
  },
};

module.exports = barangModel;

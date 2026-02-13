const userModel = require("../models/userModel");

const authService = {
  login: async (userKode, password) => {
    const users = await userModel.findByCredentials(userKode, password);
    if (users.length > 0) {
      return users[0];
    }
    throw new Error("Kode User atau Password salah");
  },
};

module.exports = authService;

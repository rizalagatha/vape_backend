const barangModel = require("../models/barangModel");

const barangService = {
  listBarang: async () => await barangModel.getAll(),

  addBarang: async (data, userKode) => {
    const payload = {
      ...data,
      brg_isaktif: 1,
      date_create: new Date(),
      user_create: userKode,
    };
    return await barangModel.create(payload);
  },

  editBarang: async (id, data, userKode) => {
    const payload = {
      ...data,
      date_modified: new Date(),
      user_modified: userKode,
    };
    return await barangModel.update(id, payload);
  },

  removeBarang: async (id) => await barangModel.delete(id),
};

module.exports = barangService;

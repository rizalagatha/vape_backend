const barangService = require("../services/barangService");

const barangController = {
  list: async (req, res) => {
    try {
      // Ubah dari fetchBarang() menjadi listBarang()
      const data = await barangService.listBarang();
      res.status(200).json({ success: true, data });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  },

  detail: async (req, res) => {
    try {
      const data = await barangService.fetchBarangDetail(req.params.id);
      res.status(200).json({ success: true, data });
    } catch (error) {
      res.status(404).json({ success: false, message: error.message });
    }
  },
  create: async (req, res) => {
    try {
      const userKode = req.body.user_create || "SYSTEM";
      const data = { ...req.body };

      // Pastikan brg_kode tidak ikut dikirim agar Auto Increment jalan
      delete data.brg_kode;
      delete data.user_create;

      await barangService.addBarang(data, userKode);
      res
        .status(201)
        .json({ success: true, message: "Barang berhasil ditambahkan" });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  },

  update: async (req, res) => {
    try {
      const { id } = req.params;
      const userKode = req.body.user_modified || "SYSTEM";
      const data = req.body;
      delete data.user_modified;

      await barangService.editBarang(id, data, userKode);
      res
        .status(200)
        .json({ success: true, message: "Barang berhasil diperbarui" });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  },

  delete: async (req, res) => {
    try {
      const { id } = req.params;
      await barangService.removeBarang(id);
      res
        .status(200)
        .json({ success: true, message: "Barang berhasil dihapus" });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  },
};

module.exports = barangController;

const authService = require("../services/authService");

const authController = {
  login: async (req, res) => {
    try {
      // Pastikan destructuring ini sama dengan yang dikirim frontend
      const { user_kode, password } = req.body; 
      const user = await authService.login(user_kode, password);
      
      res.status(200).json({
        success: true,
        message: 'Login berhasil',
        data: user
      });
    } catch (error) {
      res.status(401).json({
        success: false,
        message: error.message
      });
    }
  }
};

module.exports = authController;

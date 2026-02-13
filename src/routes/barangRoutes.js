const express = require("express");
const router = express.Router();
const barangController = require("../controllers/barangController");

router.get("/", barangController.list);
router.post("/", barangController.create); // Create
router.put("/:id", barangController.update); // Update
router.delete("/:id", barangController.delete); // Delete

module.exports = router;

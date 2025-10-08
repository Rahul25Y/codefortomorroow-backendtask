const express = require("express");
const { addService, getServices, updateService, deleteService } = require("../controllers/servicePriceControllers");
const router = express.Router();
const jwtAuthUserVerify = require('../middleware/auth');

router.use(jwtAuthUserVerify);
router.post("/category/:categoryId/service", addService);
router.get("/category/:categoryId/services", getServices);
router.put("/category/:categoryId/service/:serviceId", updateService);
router.delete("/category/:categoryId/service/:serviceId", deleteService);

module.exports = router;
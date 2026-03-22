const express = require("express");
const router = express.Router();
const userController = require("../controllers/userController");

// USER CRUD
router.post("/users", userController.createUser);
router.get("/users/:id", userController.getUser);
router.put("/users/:id", userController.updateUser);
router.delete("/users/:id", userController.deleteUser);

// USER ACTIVITY TRACKING
router.post("/activity", userController.logActivity);
router.get("/activity/:userId", userController.getUserActivity);

// CARBON FOOTPRINT HISTORY
router.post("/carbon-history", userController.saveCarbonHistory);
router.get("/carbon-history/:userId", userController.getCarbonHistory);

// USER DASHBOARD METRICS
router.get("/user-metrics/:userId", userController.getUserMetrics);

module.exports = router;
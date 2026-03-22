const userModel = require("../models/userModel");
const activityModel = require("../models/activityModel");
const carbonHistoryModel = require("../models/carbonHistoryModel");
const userMetricsService = require("../services/userMetricsService");

// CREATE USER
exports.createUser = async (req, res) => {
  try {
    const result = await userModel.createUser(req.body);
    res.json(result);
  } catch (error) {
    res.status(500).json(error);
  }
};

// GET USER
exports.getUser = async (req, res) => {
  const user = await userModel.getUserById(req.params.id);
  res.json(user);
};

// UPDATE USER
exports.updateUser = async (req, res) => {
  const result = await userModel.updateUser(req.params.id, req.body);
  res.json(result);
};

// DELETE USER
exports.deleteUser = async (req, res) => {
  const result = await userModel.deleteUser(req.params.id);
  res.json(result);
};

// LOG USER ACTIVITY
exports.logActivity = async (req, res) => {
  const result = await activityModel.logActivity(req.body);
  res.json(result);
};

// GET USER ACTIVITY
exports.getUserActivity = async (req, res) => {
  const activity = await activityModel.getActivityByUser(req.params.userId);
  res.json(activity);
};

// SAVE CARBON HISTORY
exports.saveCarbonHistory = async (req, res) => {
  const result = await carbonHistoryModel.saveCarbonHistory(req.body);
  res.json(result);
};

// GET CARBON HISTORY
exports.getCarbonHistory = async (req, res) => {
  const history = await carbonHistoryModel.getCarbonHistory(req.params.userId);
  res.json(history);
};

// USER DASHBOARD METRICS
exports.getUserMetrics = async (req, res) => {
  const metrics = await userMetricsService.getUserMetrics(req.params.userId);
  res.json(metrics);
};
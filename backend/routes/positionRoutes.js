// routes/positionRoutes.js
const express = require('express');
const router = express.Router();
const {
  getPositions,
  getPositionById,
  createPosition,
  updatePosition,
  deletePosition,
} = require('../controllers/positionController');

router.route('/').get(getPositions).post(createPosition);

router.route('/:id').get(getPositionById).put(updatePosition).delete(deletePosition);

module.exports = router;

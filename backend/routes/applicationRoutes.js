const express = require('express');
const {
  getApplications,
  createApplication,
  updateApplication,
  deleteApplication,
  sendStatusEmail,
} = require('../controllers/applicationController');

const router = express.Router();

router.get('/', getApplications);
router.post('/', createApplication);
router.patch('/:id', updateApplication);
router.post('/:id/send-email', sendStatusEmail);
router.delete('/:id', deleteApplication);

module.exports = router;

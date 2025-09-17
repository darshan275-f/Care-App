'use strict';

const router = require('express').Router();
const { authRequired } = require('../middleware/auth');
const { getMyPatient, updateMyPatient, linkCaregiver } = require('../controllers/patient.controller');

router.get('/me', authRequired, getMyPatient);
router.put('/me', authRequired, updateMyPatient);
router.post('/me/link-caregiver', authRequired, linkCaregiver);

module.exports = router;

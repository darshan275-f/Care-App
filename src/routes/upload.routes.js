'use strict';

const router = require('express').Router();
const { authRequired } = require('../middleware/auth');
const { upload } = require('../middleware/upload');
const { uploadPhoto } = require('../controllers/upload.controller');

router.post('/photo', authRequired, upload.single('file'), uploadPhoto);

module.exports = router;

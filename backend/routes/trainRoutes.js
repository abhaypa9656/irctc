const express = require('express');
const router = express.Router();
const { getAllTrains, getTrainByNumber ,searchTrains } = require('../controllers/trainController');

router.get('/', getAllTrains);
router.get('/:train_no', getTrainByNumber);
router.post('/search', searchTrains);


module.exports = router;


// const { searchTrains } = require('../controllers/trainController');
// module.exports = router;

const express = require('express');
const router = express.Router();
const { bookTicket, cancelTicket, getUserBookings, getBookingByPNR , deleteTicket} = require('../controllers/bookingController');


router.post('/book', bookTicket);
router.put('/cancel/:pnr', cancelTicket);
router.get('/user/:userId', getUserBookings);
router.get('/pnr/:pnr', getBookingByPNR);
router.delete('/delete/:pnr', deleteTicket);



module.exports = router;




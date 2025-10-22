const Booking = require('../models/Booking');
const { v4: uuidv4 } = require('uuid');

// Book a ticket
exports.bookTicket = async (req, res) => {
  try {
    const { userId, train_no, date, from, to, passengers } = req.body;

    const booking = await Booking.create({
      pnr: 'PNR' + uuidv4().slice(0, 6).toUpperCase(),
      user: userId,
      train_no,
      date,
      from,
      to,
      passengers,
      status: 'CONFIRMED'
    });

    res.status(201).json(booking);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// Cancel a ticket
exports.cancelTicket = async (req, res) => {
  try {
    const { pnr } = req.params;

   const booking = await Booking.findOne({ pnr });


    console.log( booking);


    if (!booking) return res.status(404).json({ message: 'Booking not found' });

    booking.status = 'CANCELLED';
    await booking.save();

    res.json({ message: 'Ticket cancelled', booking });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// Get bookings by user
exports.getUserBookings = async (req, res) => {
  try {
    const { userId } = req.params; // get userId from URL
    console.log("Fetching bookings for userId:", userId);

    const bookings = await Booking.find({ user: userId });
    console.log("Bookings found:", bookings);

    res.json(bookings);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};




// Get booking details by PNR
exports.getBookingByPNR = async (req, res) => {
  try {
    const { pnr } = req.params;

    const booking = await Booking.findOne({ pnr });

    if (!booking) return res.status(404).json({ message: 'Booking not found' });

    res.json(booking);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};



// DELETE TICKET
exports.deleteTicket = async (req, res) => {
  try {
    const { pnr } = req.params;

    // Find and delete the booking by PNR
    const booking = await Booking.findOneAndDelete({ pnr });

    // If no booking found
    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    // Successfully deleted
    res.json({ message: 'Ticket deleted successfully', deletedBooking: booking });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};


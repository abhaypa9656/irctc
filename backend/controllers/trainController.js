const Train = require('../models/Train');

// Get all trains
exports.getAllTrains = async (req, res) => {
  try {
    const trains = await Train.find();
    res.json(trains);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// Get train by number
exports.getTrainByNumber = async (req, res) => {
  try {
    const train = await Train.findOne({ train_no: req.params.train_no });
    if (!train) return res.status(404).json({ message: 'Train not found' });
    res.json(train);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};



// const Train = require('../models/Train');

// Search Trains by from, to, and date
exports.searchTrains = async (req, res) => {
  try {
    const { from, to, date } = req.body;

    // Convert date to day name (e.g. "Mon")
    const day = new Date(date).toLocaleString('en-us', { weekday: 'short' });

    // Find trains that match route and run that day OR run daily
    const trains = await Train.find({
      from: new RegExp(`^${from}$`, 'i'),
      to: new RegExp(`^${to}$`, 'i'),
      $or: [
        { available_days: { $in: [day] } },
        { available_days: { $in: ['Daily'] } }
      ]
    });

    if (trains.length === 0) {
      return res.status(404).json({ message: 'No trains available on this route or date' });
    }

    res.json(trains);

  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};







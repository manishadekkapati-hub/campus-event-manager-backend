// backend/src/controllers/eventController.js
export const getAllEvents = (req, res) => {
  res.status(200).json({ message: 'All events fetched successfully!' });
};

export const createEvent = (req, res) => {
  const newEvent = req.body;
  res.status(201).json({ message: 'Event created successfully!', event: newEvent });
};

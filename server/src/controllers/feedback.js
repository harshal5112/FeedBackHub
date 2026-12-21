const Feedback = require('../models/Feedback');
const { fail } = require('../middleware');

const found = (res, data) => (data ? res.json({ success: true, data }) : fail(res, 404, 'Feedback not found'));

exports.create = async (req, res) => {
  const { customerName, rating, comment } = req.body;
  const data = await Feedback.create({ customerName, rating, comment });
  res.status(201).json({ success: true, data });
};
exports.list = async (req, res) => found(res, await Feedback.find().sort({ createdAt: -1 }));
exports.getOne = async (req, res) => found(res, await Feedback.findById(req.params.id));
exports.setStatus = async (req, res) =>
  found(res, await Feedback.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true }));
exports.remove = async (req, res) => found(res, await Feedback.findByIdAndDelete(req.params.id));

exports.stats = async (req, res) => {
  const [row] = await Feedback.aggregate([{ $group: {
    _id: null,
    total: { $sum: 1 },
    average: { $avg: '$rating' },
    pending: { $sum: { $cond: [{ $eq: ['$status', 'pending'] }, 1, 0] } },
  } }]);
  const { total = 0, average = 0, pending = 0 } = row || {};
  res.json({ success: true, data: { total, averageRating: Math.round(average * 10) / 10, pending, reviewed: total - pending } });
};

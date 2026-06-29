import express from 'express';
import Group from '../models/Group.js';
import auth from '../middleware/auth.js';
import crypto from 'crypto';

const router = express.Router();

router.get('/', auth, async (req, res) => {
  try {
    const groups = await Group.find({ members: req.user._id }).populate('members', 'name email');
    res.json(groups);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

router.post('/', auth, async (req, res) => {
  try {
    const inviteCode = crypto.randomBytes(4).toString('hex').toUpperCase();
    const group = await Group.create({
      ...req.body,
      owner: req.user._id,
      members: [req.user._id],
      inviteCode
    });
    res.status(201).json(group);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

router.post('/join', auth, async (req, res) => {
  try {
    const { inviteCode } = req.body;
    const group = await Group.findOne({ inviteCode });
    if (!group) return res.status(404).json({ message: 'Group not found' });
    if (group.members.includes(req.user._id)) return res.status(400).json({ message: 'Already a member' });
    group.members.push(req.user._id);
    await group.save();
    res.json(group);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

router.get('/:id', auth, async (req, res) => {
  try {
    const group = await Group.findById(req.params.id).populate('members', 'name email');
    if (!group) return res.status(404).json({ message: 'Not found' });
    res.json(group);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

export default router;

import express from 'express';
import { User, Invitation, Project } from '../db.js';
import { protect } from '../middleware/auth.js';
import nodemailer from 'nodemailer';

const router = express.Router();

// Send Invitation
router.post('/invite', protect, async (req, res) => {
  const { receiverId, projectId } = req.body;
  const senderId = req.user._id;

  try {
    // Check if invitation already exists
    const existing = await Invitation.findOne({
      senderId,
      receiverId,
      status: 'pending'
    });

    if (existing) {
      return res.status(400).json({ message: 'Invitation already pending' });
    }

    const invitation = await Invitation.create({
      senderId,
      receiverId,
      projectId,
      status: 'pending'
    });

    // Optional: Email Notification logic
    const receiver = await User.findById(receiverId);
    if (receiver && process.env.EMAIL_PASS) {
      // (Email sending logic)
    }

    res.json({ success: true, invitation });
  } catch (error) {
    console.error('Invite Error:', error);
    res.status(500).json({ message: 'Failed to send invitation' });
  }
});

// Get My Invitations
router.get('/invitations', protect, async (req, res) => {
  try {
    const invitations = await Invitation.find({
      receiverId: req.user._id,
      status: 'pending'
    })
    .populate('senderId', 'name username')
    .populate('projectId', 'name');

    // Format for frontend expectations
    const formatted = invitations.map(inv => ({
      id: inv._id,
      sender: inv.senderId,
      project: inv.projectId,
      status: inv.status
    }));

    res.json(formatted);
  } catch (error) {
    console.error('Fetch Invitations Error:', error);
    res.status(500).json({ message: 'Failed to fetch invitations' });
  }
});

// Accept Invitation
router.post('/invitations/:id/accept', protect, async (req, res) => {
  try {
    const invitation = await Invitation.findById(req.params.id);
    if (!invitation || invitation.receiverId.toString() !== req.user._id.toString()) {
      return res.status(404).json({ message: 'Invitation not found' });
    }

    invitation.status = 'accepted';
    await invitation.save();

    res.json({ success: true, message: 'Invitation accepted' });
  } catch (error) {
    res.status(500).json({ message: 'Failed to accept invitation' });
  }
});

// Decline Invitation
router.post('/invitations/:id/decline', protect, async (req, res) => {
  try {
    const invitation = await Invitation.findById(req.params.id);
    if (!invitation || invitation.receiverId.toString() !== req.user._id.toString()) {
      return res.status(404).json({ message: 'Invitation not found' });
    }

    invitation.status = 'declined';
    await invitation.save();

    res.json({ success: true, message: 'Invitation declined' });
  } catch (error) {
    res.status(500).json({ message: 'Failed to decline invitation' });
  }
});

export default router;

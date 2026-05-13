import express from 'express';
import { User, Invitation, Project } from '../db.js';
import { protect } from '../middleware/auth.js';
import nodemailer from 'nodemailer';

const router = express.Router();

// Send Invitation
router.post('/invite', protect, async (req, res) => {
  const { receiverId, projectId } = req.body;
  const senderId = req.user.id;

  try {
    // Check if invitation already exists
    const existing = await Invitation.findOne({
      where: { senderId, receiverId, status: 'pending' }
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

    // Optional: Send Email notification here as well
    const receiver = await User.findByPk(receiverId);
    if (receiver && process.env.EMAIL_PASS) {
      // (Email sending logic could go here)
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
    const invitations = await Invitation.findAll({
      where: { receiverId: req.user.id, status: 'pending' },
      include: [
        { model: User, as: 'sender', attributes: ['name', 'username'] },
        { model: Project, attributes: ['name'] }
      ]
    });
    res.json(invitations);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch invitations' });
  }
});

// Accept Invitation
router.post('/invitations/:id/accept', protect, async (req, res) => {
  try {
    const invitation = await Invitation.findByPk(req.params.id);
    if (!invitation || invitation.receiverId !== req.user.id) {
      return res.status(404).json({ message: 'Invitation not found' });
    }

    invitation.status = 'accepted';
    await invitation.save();

    // Here you would typically add the user to the project's team members
    // For this demo, we'll just mark it as accepted

    res.json({ success: true, message: 'Invitation accepted' });
  } catch (error) {
    res.status(500).json({ message: 'Failed to accept invitation' });
  }
});

// Decline Invitation
router.post('/invitations/:id/decline', protect, async (req, res) => {
  try {
    const invitation = await Invitation.findByPk(req.params.id);
    if (!invitation || invitation.receiverId !== req.user.id) {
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

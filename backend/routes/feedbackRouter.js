import express from 'express';
import { createFeedback, getFeedbacks } from '../controllers/feedbackController.js';
import { authMiddleware } from '../middleware.js';

const router = express.Router();

router.post('/feedback', authMiddleware, createFeedback);
router.get('/feedback', authMiddleware, getFeedbacks);
//router.get('/applications', authMiddleware, getApplications);

export default router;
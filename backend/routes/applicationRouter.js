import express from 'express';
import { createApplication, getApplications, updateApplicationStatus, getApplicationsForUser } from '../controllers/applicationController.js';
import { authMiddleware } from '../middleware.js';

const router = express.Router();

router.post('/applications', authMiddleware, createApplication);
router.get('/applications', authMiddleware, getApplications);
router.get('/applications/user', authMiddleware, getApplicationsForUser);
router.put('/applications/:id', authMiddleware, updateApplicationStatus);

export default router;
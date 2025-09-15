import express from 'express';
import { login, signup, refreshToken } from '../controllers/authController.js';

const router = express.Router();

// Simple authentication routes
router.post('/login', login);
router.post('/signup', signup);
router.post('/refresh', refreshToken);

export default router; 
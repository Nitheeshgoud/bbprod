import jwt from 'jsonwebtoken';
import User from '../models/user.js';
import { sendSuccess, sendError, handleAsyncError } from '../utils/responseHandler.js';
import logger from '../utils/logger.js';

// Simple login with username/password
export const login = handleAsyncError(async (req, res) => {
    const { username, password, role } = req.body;

    // Validation
    if (!username || !password || !role) {
        return sendError(res, null, 'Username, password, and role are required', 400);
    }

    // Validate role
    if (!['vendor', 'customer'].includes(role)) {
        return sendError(res, null, 'Role must be either vendor or customer', 400);
    }

    logger.info(`Login attempt`, { username, role, ip: req.ip });

    // For demo purposes, accept any username/password combination
    // In production, you would validate against a database
    const user = {
        _id: Date.now().toString(),
        username,
        role,
        isVerified: true
    };

    // Generate JWT tokens
    const accessToken = jwt.sign(
        { id: user._id, username: user.username, role: user.role },
        process.env.JWT_SECRET || 'default-secret',
        { expiresIn: '1h' }
    );

    const refreshToken = jwt.sign(
        { id: user._id },
        process.env.JWT_REFRESH_SECRET || 'default-refresh-secret',
        { expiresIn: '7d' }
    );

    logger.info(`User logged in successfully`, { userId: user._id, username, role });

    return sendSuccess(res, {
        user: {
            id: user._id,
            username: user.username,
            role: user.role,
            isVerified: user.isVerified
        },
        access_token: accessToken,
        refresh_token: refreshToken,
        token_type: 'Bearer',
        expires_in: 3600
    }, 'Login successful');
});

// Simple signup with username/password
export const signup = handleAsyncError(async (req, res) => {
    const { username, password, role } = req.body;

    // Validation
    if (!username || !password || !role) {
        return sendError(res, null, 'Username, password, and role are required', 400);
    }

    // Validate role
    if (!['vendor', 'customer'].includes(role)) {
        return sendError(res, null, 'Role must be either vendor or customer', 400);
    }

    logger.info(`Signup attempt`, { username, role, ip: req.ip });

    // For demo purposes, create user without database validation
    // In production, you would check if user exists and save to database
    const user = {
        _id: Date.now().toString(),
        username,
        role,
        isVerified: true
    };

    // Generate JWT tokens
    const accessToken = jwt.sign(
        { id: user._id, username: user.username, role: user.role },
        process.env.JWT_SECRET || 'default-secret',
        { expiresIn: '1h' }
    );

    const refreshToken = jwt.sign(
        { id: user._id },
        process.env.JWT_REFRESH_SECRET || 'default-refresh-secret',
        { expiresIn: '7d' }
    );

    logger.info(`User signed up successfully`, { userId: user._id, username, role });

    return sendSuccess(res, {
        user: {
            id: user._id,
            username: user.username,
            role: user.role,
            isVerified: user.isVerified
        },
        access_token: accessToken,
        refresh_token: refreshToken,
        token_type: 'Bearer',
        expires_in: 3600
    }, 'Account created successfully');
});

// Refresh JWT token
export const refreshToken = handleAsyncError(async (req, res) => {
    const { refreshToken } = req.body;

    if (!refreshToken) {
        return sendError(res, null, 'Refresh token is required', 400);
    }

    try {
        // Verify the refresh token
        const decoded = jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET || 'default-refresh-secret');
        
        // Generate new access token
        const newAccessToken = jwt.sign(
            { id: decoded.id, username: decoded.username, role: decoded.role },
            process.env.JWT_SECRET || 'default-secret',
            { expiresIn: '1h' }
        );

        logger.info(`Token refreshed for user`, { userId: decoded.id });

        return sendSuccess(res, {
            access_token: newAccessToken,
            token_type: 'Bearer',
            expires_in: 3600
        }, 'Token refreshed successfully');
    } catch (error) {
        return sendError(res, null, 'Invalid refresh token', 401);
    }
}); 
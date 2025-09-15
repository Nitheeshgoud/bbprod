
import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
    username: { type: String, required: true },
    phoneNumber: { 
        type: String, 
        required: true, 
        unique: true,
        index: true,
        match: [/^[+]?[1-9]\d{1,14}$/, 'Please enter a valid phone number']
    },
    role: { type: String, required: true, enum: ['vendor', 'customer'] },
    isVerified: { type: Boolean, default: false },
    createdAt: { type: Date, default: Date.now },
    updatedAt: { type: Date, default: Date.now }
}, {
    timestamps: true
});

// Mock user storage for when MongoDB is not available
let mockUsers = [];

// Create a mock User class that mimics Mongoose model behavior
class MockUser {
    constructor(data) {
        this._id = Date.now().toString() + Math.random().toString(36).substr(2, 9);
        this.username = data.username;
        this.phoneNumber = data.phoneNumber;
        this.role = data.role;
        this.isVerified = data.isVerified || false;
        this.createdAt = new Date();
        this.updatedAt = new Date();
    }

    async save() {
        // Check if user already exists
        const existingIndex = mockUsers.findIndex(u => u.phoneNumber === this.phoneNumber);
        if (existingIndex !== -1) {
            mockUsers[existingIndex] = this;
        } else {
            mockUsers.push(this);
        }
        return this;
    }

    static async findOne(query) {
        if (query.phoneNumber) {
            return mockUsers.find(u => u.phoneNumber === query.phoneNumber) || null;
        }
        if (query._id) {
            return mockUsers.find(u => u._id === query._id) || null;
        }
        return null;
    }

    static async findById(id) {
        return mockUsers.find(u => u._id === id) || null;
    }
}

// Check if MongoDB is connected
const isMongoConnected = () => {
    return mongoose.connection.readyState === 1;
};

// Export either real User model or mock User class
const User = isMongoConnected() ? mongoose.model('User', userSchema) : MockUser;

export default User;


import dotenv from 'dotenv';
import mongoose from 'mongoose';
import User from './server/models/User.js';
dotenv.config({ path: './server/.env' });

const checkUsers = async () => {
    try {
        const baseUri = process.env.MONGODB_URI;
        const uri = baseUri.includes('?')
            ? baseUri.replace('?', 'hotel-booking?')
            : `${baseUri}/hotel-booking`;

        await mongoose.connect(uri);
        const users = await User.find({});
        console.log(`Found ${users.length} users:`);
        users.forEach(u => {
            console.log(`ID: ${u._id}, Name: ${u.username}, Email: ${u.email}, Role: ${u.role}`);
        });
        process.exit(0);
    } catch (e) {
        console.error(e);
        process.exit(1);
    }
}
checkUsers();

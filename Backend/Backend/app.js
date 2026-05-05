import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import router from './Routes/userRoute.js';

const app = express();
dotenv.config();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3001;

app.use("/api", router);

mongoose.connect(process.env.MONGODB_URI)
    .then(() => {
        console.log('Connected to MongoDB');
        app.listen(PORT, () => {
         console.log(`Server is running on port ${PORT}`);
        });

    })
    .catch(err => console.error('Could not connect to MongoDB', err));




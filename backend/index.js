import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import authRouter from './routes/authRouter.js';
import feedbackRouter from './routes/feedbackRouter.js';
import getFeedbacks from './routes/feedbackRouter.js';
import applicationRouter from './routes/applicationRouter.js'

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());
app.use('/api', authRouter);
app.use('/api', feedbackRouter);
app.use('/api', getFeedbacks);
app.use('/api', applicationRouter);

app.get('/', (req, res) => {
  res.send('Server is running');
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server started on port ${PORT}`);
});

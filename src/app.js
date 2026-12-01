import express from 'express';
import dotenv from 'dotenv';

const authRoutes = require('./routes/auth.routes');
const eventRoutes = require('./routes/event.routes');
const guestRoutes = require('./routes/guest.routes');
const app = express();
dotenv.config();

app.use(express.json());

// ... after app.use(express.json()) ...
app.use('/api/auth', authRoutes);
app.use('/api/events', eventRoutes);
app.use('/api/guests', guestRoutes);

const PORT = process.env.PORT || 3000;      

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});

export default app;
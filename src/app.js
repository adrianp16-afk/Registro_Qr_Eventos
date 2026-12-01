const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./config/db');

// Cargar variables de entorno y conectar a MongoDB
dotenv.config();
connectDB();

const app = express();

// Middlewares globales
app.use(cors());
app.use(express.json());

// Rutas (descomentar cuando tu compañero suba los archivos de routes)
// const authRoutes = require('./routes/auth.routes');
// const eventRoutes = require('./routes/event.routes');
// const guestRoutes = require('./routes/guest.routes');

// app.use('/api/auth', authRoutes);
// app.use('/api/events', eventRoutes);
// app.use('/api/guests', guestRoutes);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

module.exports = app;
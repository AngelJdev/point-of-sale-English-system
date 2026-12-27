require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;

// Configuracion de CORS para Produccion
const corsOptions = {
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  optionsSuccessStatus: 200
};

// Middlewares
app.use(cors(corsOptions));
app.use(express.json());

// Vercel conserva el prefijo del servicio. En desarrollo también se usa /api.
const backend = express.Router();
backend.get('/', (req, res) => {
  res.send('API funcionando');
});

// Rutas
const productRoutes = require('./routes/productRoutes');
const saleRoutes = require('./routes/saleRoutes');
const userRoutes = require('./routes/userRoutes');
const cashRoutes = require('./routes/cashRoutes');
const clientRoutes = require('./routes/clientRoutes');
const supplierRoutes = require('./routes/supplierRoutes');
const settingsRoutes = require('./routes/settingsRoutes');
const { protect } = require('./middleware/authMiddleware');

backend.use('/api/products', protect, productRoutes);
backend.use('/api/sales', protect, saleRoutes);
backend.use('/api/users', userRoutes);
backend.use('/api/cash', protect, cashRoutes);
backend.use('/api/clients', protect, clientRoutes);
backend.use('/api/suppliers', protect, supplierRoutes);
backend.use('/api/settings', protect, settingsRoutes);
app.use(['/_/backend', '/'], backend);

// Conexión a MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('Conectado a MongoDB');
    app.listen(PORT, () => {
      console.log(`Servidor corriendo en el puerto ${PORT}`);
    });
  })
  .catch((error) => {
    console.error('Error conectando a MongoDB:', error.message);
  });

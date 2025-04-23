// import express from 'express';
// import cors from 'cors';
// import adminRoutes from './routes/adminRoutes'; // Admin Routes
// import teacherRoutes from './routes/teacherRoutes'; // Teacher Routes
// import swaggerUi from 'swagger-ui-express';
// import swaggerSpec from './swagger';

// const app = express();

// // Middleware
// app.use(cors());
// app.use(express.json());

// // API Routes
// app.use('/api/admin', adminRoutes);  // Admin Routes
// app.use('/api/teacher', teacherRoutes);  // Teacher Routes

// // Swagger Documentation Route
// app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// // Test Route
// app.get('/', (req, res) => {
//   res.send('API is running...');
// });

// const express = require('express');
// const cors = require('cors');
// const adminRoutes = require('./routes/adminRoutes');

// const swaggerUi = require('swagger-ui-express');
// const swaggerSpec = require('./swagger');

// const app = express();

// // Middleware
// app.use(cors());
// app.use(express.json());


// // Swagger Documentation Route
// app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// // Test Route
// app.get('/', (req, res) => {
//   res.send('API is running...');
// });

// // Export the app
// module.exports = app;

const express = require('express');
const cors = require('cors');
const adminRoutes = require('./routes/adminRoutes');
const teacherRoutes = require('./routes/teacherRoutes');
const studentRoutes = require('./routes/studentRoutes');
const parentRoutes = require('./routes/parentRoutes');
const resultRoutes  = require('./routes/resultRoutes');



const swaggerUi = require('swagger-ui-express');
const swaggerSpec = require('./swagger');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/admin', adminRoutes);
app.use('/api/teacher', teacherRoutes);
app.use('/api/student', studentRoutes);
app.use('/api/parent', parentRoutes);
app.use('/api/results', resultRoutes); 

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Basic Route
app.get('/', (req, res) => {
  res.send('API is running...');
});

module.exports = app; // Export the app for use in the server.js

// src/swagger.js
const swaggerJSDoc = require('swagger-jsdoc');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'School Admin Auth API',
      version: '1.0.0',
      description: 'Authentication endpoints for Admins'
    },
    components: {
      schemas: {
        AdminSignup: {
          type: 'object',
          required: ['fullName','email','password','confirmPassword'],
          properties: {
            fullName: { type: 'string', example: 'John Doe' },
            email:    { type: 'string', format: 'email', example: 'admin@school.com' },
            password: { type: 'string', format: 'password' },
            confirmPassword: { type: 'string', format: 'password' }
          }
        },
        AdminLogin: {
          type: 'object',
          required: ['email','password'],
          properties: {
            email:    { type: 'string', format: 'email' },
            password: { type: 'string', format: 'password' }
          }
        },
        ForgotPassword: {
          type: 'object',
          required: ['email'],
          properties: {
            email: { type: 'string', format: 'email' }
          }
        }
      }
    }
  },
  apis: ['./src/routes/*.js']
};

module.exports = swaggerJSDoc(options);

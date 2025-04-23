const studentController = require('../controllers/studentController');
// src/routes/studentRoutes.js
const express = require('express');
const {
  
  getResultByRollNumber,
  downloadPDF,
  downloadExcel
} = require('../controllers/studentController');
const router = express.Router();


/**
 * @swagger
 * tags:
 *   name: Student
 *   description: Endpoints for student result retrieval/download
 */

/**
 * @swagger
 * /api/student/result/{rollNumber}:
 *   get:
 *     summary: Get result by roll number (JSON)
 *     tags: [Student]
 *     parameters:
 *       - in: path
 *         name: rollNumber
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Result fetched successfully
 *       404:
 *         description: No results found
 */
router.get('/result/:rollNumber', getResultByRollNumber);

/**
 * @swagger
 * /api/student/result/{rollNumber}/pdf:
 *   get:
 *     summary: Download result as PDF
 *     tags: [Student]
 *     parameters:
 *       - in: path
 *         name: rollNumber
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: PDF file stream
 *       404:
 *         description: Result not found
 */
router.get('/result/:rollNumber/pdf', downloadPDF);

/**
 * @swagger
 * /api/student/result/{rollNumber}/excel:
 *   get:
 *     summary: Download result as Excel
 *     tags: [Student]
 *     parameters:
 *       - in: path
 *         name: rollNumber
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Excel file stream
 *       404:
 *         description: Result not found
 */
router.get('/result/:rollNumber/excel', downloadExcel);


/**
 * @swagger
 * /api/student/login:
 *   post:
 *     summary: Student login by ID
 *     tags: [Student]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               studentId:
 *                 type: string
 *     responses:
 *       200:
 *         description: Logged in successfully
 *       404:
 *         description: Student not found
 */
router.post('/login', studentController.login);

module.exports = router;

const express = require('express');
const {
    loginParent,
  getResultByRollNumber,
  downloadPDF,
  downloadExcel
} = require('../controllers/parentController');

const router = express.Router();
/**
 * @swagger
 * /api/parent/login:
 *   post:
 *     summary: Parent login by email
 *     tags:
 *       - Parent
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *             properties:
 *               email:
 *                 type: string
 *                 format: email
 *                 example: parent@example.com
 *     responses:
 *       200:
 *         description: Login successful — returns parent record with student(s)
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 data:
 *                   type: object
 *                   properties:
 *                     id:
 *                       type: string
 *                     fullName:
 *                       type: string
 *                     email:
 *                       type: string
 *                     students:
 *                       type: array
 *                       items:
 *                         type: object
 *                         properties:
 *                           id:
 *                             type: string
 *                           fullName:
 *                             type: string
 *                           rollNumber:
 *                             type: string
 *                           class:
 *                             type: object
 *                             properties:
 *                               name:
 *                                 type: string
 *       400:
 *         description: Missing email
 *       404:
 *         description: Parent not found
 *       500:
 *         description: Internal server error
 */
router.post('/login', loginParent);


/**
 * @swagger
 * tags:
 *   name: Parent
 *   description: Endpoints for parent to view/download student results
 */

/**
 * @swagger
 * /api/parent/result/{rollNumber}:
 *   get:
 *     summary: Get student result by roll number (JSON)
 *     tags: [Parent]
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
 * /api/parent/result/{rollNumber}/pdf:
 *   get:
 *     summary: Download student result as PDF
 *     tags: [Parent]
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
 * /api/parent/result/{rollNumber}/excel:
 *   get:
 *     summary: Download student result as Excel
 *     tags: [Parent]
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

module.exports = router;

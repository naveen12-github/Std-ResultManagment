// routes/resultRoutes.js
const express = require('express');
const router = express.Router();
const resultController = require('../controllers/resultController');

/**
 * @swagger
 * /api/results/student/{id}:
 *   get:
 *     tags:
 *       - Results
 *     summary: Get all exam results for a given student
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Student ID
 *     responses:
 *       200:
 *         description: Array of result records
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 data:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       subject:
 *                         type: object
 *                         properties:
 *                           id:
 *                             type: string
 *                           name:
 *                             type: string
 *                       examType:
 *                         type: string
 *                       examDate:
 *                         type: string
 *                       marks:
 *                         type: integer
 *                       grade:
 *                         type: string
 *       500:
 *         description: Server error
 */
router.get('/student/:id', resultController.getResultsByStudent);

module.exports = router;

const express = require('express');
const router = express.Router();
const teacherController = require('../controllers/teacherController');

/**
 * @swagger
 * /api/teacher/login:
 *   post:
 *     summary: Teacher login using teacherId
 *     tags: [Teacher]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - teacherId
 *             properties:
 *               teacherId:
 *                 type: string
 *     responses:
 *       200:
 *         description: Login successful, returns teacher object
 */
router.post('/login', teacherController.login);

/**
 * @swagger
 * /api/teacher/marks:
 *   post:
 *     summary: Add or update student marks
 *     tags: [Teacher]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: array
 *             items:
 *               type: object
 *               required: [studentId, subjectId, marks, examType, classId]
 *               properties:
 *                 studentId: { type: string }
 *                 subjectId: { type: string }
 *                 marks: { type: number }
 *                 grade: { type: string }
 *                 percentage: { type: number }
 *                 examType: { type: string }
 *                 classId: { type: string }
 *     responses:
 *       201:
 *         description: Marks submitted or updated
 */
router.post('/marks', teacherController.addMarks);

/**
 * @swagger
 * /api/teacher/results:
 *   get:
 *     summary: View result summary for a class
 *     tags: [Teacher]
 *     parameters:
 *       - in: query
 *         name: className
 *         schema: { type: string }
 *         description: Class business‑ID (e.g. CL10-A)
 *       - in: query
 *         name: section
 *         schema: { type: string }
 *         description: Section letter (e.g. A)
 *     responses:
 *       200:
 *         description: Class summary data
 */
router.get('/results', teacherController.viewResults);

/**
 * @swagger
 * /api/teacher/results/{studentId}:
 *   get:
 *     summary: View all marks for a single student
 *     tags: [Teacher]
 *     parameters:
 *       - in: path
 *         name: studentId
 *         required: true
 *         schema: { type: string }
 *         description: Student rollNumber (business ID)
 *     responses:
 *       200:
 *         description: Student + marks
 *       404:
 *         description: Student not found
 */
router.get('/results/:studentId', teacherController.getStudentResults);

/**
 * @swagger
 * /api/teacher/profile/{teacherId}:
 *   get:
 *     summary: Get teacher profile
 *     tags: [Teacher]
 *     parameters:
 *       - in: path
 *         name: teacherId
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Profile data
 */
router.get('/profile/:teacherId', teacherController.getProfile);

/**
 * @swagger
 * /api/teacher/profile/{teacherId}:
 *   put:
 *     summary: Update teacher profile
 *     tags: [Teacher]
 *     parameters:
 *       - in: path
 *         name: teacherId
 *         required: true
 *         schema: { type: string }
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               fullName:    { type: string }
 *               department:  { type: string }
 *               qualification:{ type: string }
 *               designation: { type: string }
 *     responses:
 *       200:
 *         description: Profile updated
 */
// Download student’s result as PDF
router.get(
    '/results/:studentId/pdf',
    teacherController.downloadPDF
  )
  
  // Download student’s result as Excel
  router.get(
    '/results/:studentId/excel',
    teacherController.downloadExcel
  )
  



module.exports = router;

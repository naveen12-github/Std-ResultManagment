const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');



/**
 * @swagger
 * /api/admin/signup:
 *   post:
 *     tags:
 *       - Admin
 *     summary: Register a new admin
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/AdminSignup'
 *     responses:
 *       '201':
 *         description: Admin created successfully
 *       '400':
 *         description: Bad request (validation error)
 */
router.post('/signup', adminController.signup);

/**
 * @swagger
 * /api/admin/login:
 *   post:
 *     tags:
 *       - Admin
 *     summary: Admin login
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/AdminLogin'
 *     responses:
 *       '200':
 *         description: Login successful
 *       '401':
 *         description: Invalid credentials
 */
router.post('/login', adminController.login);

/**
 * @swagger
 * /api/admin/forgot-password:
 *   post:
 *     tags:
 *       - Admin
 *     summary: Send password reset instructions
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ForgotPassword'
 *     responses:
 *       '200':
 *         description: Reset email sent (simulated)
 *       '404':
 *         description: Email not found
 */
router.post('/forgot-password', adminController.forgotPassword);


//admin dashboard routes

/**
 * @swagger
 * /api/admin/student:
 *   post:
 *     tags:
 *       - Admin
 *     summary: Create a student and their parent
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - fullName
 *               - rollNumber
 *               - section
 *               - classId
 *               - dateOfBirth
 *               - academicYear
 *               - parent
 *             properties:
 *               fullName:
 *                 type: string
 *               rollNumber:
 *                 type: string
 *               section:
 *                 type: string
 *               classId:
 *                 type: string
 *                 description: Class name (e.g., "CL10-A")
 *               dateOfBirth:
 *                 type: string
 *                 format: date
 *               academicYear:
 *                 type: string
 *               parent:
 *                 type: object
 *                 required:
 *                   - fullName
 *                   - email
 *                   - phone
 *                   - occupation
 *                 properties:
 *                   fullName:
 *                     type: string
 *                   email:
 *                     type: string
 *                   phone:
 *                     type: string
 *                   occupation:
 *                     type: string
 *     responses:
 *       201:
 *         description: Student and parent created successfully
 *       400:
 *         description: Bad request (e.g., missing fields or class not found)
 */
router.post('/student', adminController.createStudent);


/**
 * @swagger
 * /api/admin/teacher:
 *   post:
 *     tags:
 *       - Admin
 *     summary: Create a teacher
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               fullName:
 *                 type: string
 *               teacherId:
 *                 type: string
 *               department:
 *                 type: string
 *               designation:
 *                 type: string
 *               qualification:
 *                 type: string
 *               classes:
 *                 type: array
 *                 items:
 *                   type: string
 *               dateOfJoining:
 *                 type: string
 *                 format: date
 *     responses:
 *       201:
 *         description: Teacher created successfully
 */
router.post('/teacher', adminController.createTeacher);

/**
 * @swagger
 * /api/admin/subject:
 *   post:
 *     tags:
 *       - Admin
 *     summary: Create a subject and assign it to a class and teacher
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               code:
 *                 type: string
 *               classId:
 *                 type: string
 *               teacherId:
 *                 type: string
 *     responses:
 *       201:
 *         description: Subject created successfully
 */
router.post('/subject', adminController.createSubject);

/**
 * @swagger
 * /api/admin/assign-marks:
 *   post:
 *     tags:
 *       - Admin
 *     summary: Assign marks to a student for a subject
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               studentId:
 *                 type: string
 *               subjectId:
 *                 type: string
 *               examType:
 *                 type: string
 *               marks:
 *                 type: integer
 *               grade:
 *                 type: string
 *               percentage:
 *                 type: number
 *     responses:
 *       201:
 *         description: Marks assigned successfully
 */
router.post('/assign-marks', adminController.assignMarks);
/**
  * @swagger
  * /api/admin/class:
  *   post:
  *     tags:
  *       - Admin
  *     summary: Create a new class
  *     requestBody:
  *       required: true
  *       content:
  *         application/json:
  *           schema:
  *             type: object
  *             required:
  *               - name
  *               - section
  *               - strength
  *             properties:
  *               name:
  *                 type: string
  *                 example: "Class 10"
  *               section:
  *                 type: string
  *                 example: "A"
  *               strength:
  *                 type: integer
  *                 example: 30
  *     responses:
  *       201:
  *         description: Class created successfully
  *       400:
  *         description: Bad request (validation error)
  */
router.post('/class', adminController.createClass);
/**
 * @swagger
 * /api/admin/students:
 *   get:
 *     tags:
 *       - Admin
 *     summary: Retrieve a list of students (with user & class info)
 *     parameters:
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 100
 *         description: Maximum number of students to return
 *     responses:
 *       200:
 *         description: A JSON object containing a `success` flag and array of students
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 data:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       id:
 *                         type: string
 *                         example: "60d0fe4f5311236168a109ca"
 *                       rollNumber:
 *                         type: string
 *                         example: "STU1234"
 *                       user:
 *                         type: object
 *                         properties:
 *                           firstName:
 *                             type: string
 *                             example: "Jane"
 *                           lastName:
 *                             type: string
 *                             example: "Doe"
 *                       class:
 *                         type: object
 *                         properties:
 *                           name:
 *                             type: string
 *                             example: "10th Grade"
 *                           section:
 *                             type: string
 *                             example: "A"
 *       500:
 *         description: Server error
 */
router.get('/students', adminController.getAllStudents);

/**
 * @swagger
 * /api/admin/subjects:
 *   get:
 *     tags:
 *       - Admin
 *     summary: Retrieve all subjects
 *     responses:
 *       200:
 *         description: A list of subjects
 */
// routes/adminRoutes.js
router.get('/subjects', adminController.getAllSubjects);


/**
 * @swagger
 * /api/admin/class:
 *   get:
 *     tags:
 *       - Admin
 *     summary: Retrieve all classes
 *     responses:
 *       200:
 *         description: An array of class objects
 */
router.get('/class', adminController.getAllClasses);

router.get(
    '/results/:studentId',
    adminController.getResultsByStudent
  );


 /**
  * @swagger
  * /api/admin/class/{id}:
  *   put:
  *     tags:
  *       - Admin
  *     summary: Update an existing class
  *     parameters:
  *       - in: path
  *         name: id
  *         required: true
  *         schema:
  *           type: string
  *         description: Class ID
  *     requestBody:
  *       required: true
  *       content:
  *         application/json:
  *           schema:
  *             type: object
  *             required:
  *               - name
  *               - section
  *               - strength
  *             properties:
  *               name:
  *                 type: string
  *               section:
  *                 type: string
  *               strength:
  *                 type: integer
  *     responses:
  *       200:
  *         description: Class updated successfully
  *       400:
  *         description: Bad request (validation error)
  */
 router.put('/class/:id', adminController.updateClass);


/**
 * @swagger
 * /api/admin/class/{id}:
 *   delete:
 *     summary: Delete a class
 *     tags:
 *       - Admin
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: The UUID of the class to delete
 *     responses:
 *       200:
 *         description: Class deleted successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *       400:
 *         description: Bad request (e.g. class not found)
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.delete('/class/:id', adminController.deleteClass);



/**
 * @swagger
 * /api/admin/subject/{id}:
 *   put:
 *     summary: Update an existing subject
 *     tags:
 *       - Admin
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: UUID of the subject to update
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - code
 *               - classId
 *               - teacherId
 *             properties:
 *               name:
 *                 type: string
 *                 description: The human‑readable name of the subject
 *               code:
 *                 type: string
 *                 description: The unique code identifier for the subject
 *               classId:
 *                 type: string
 *                 description: UUID of the class this subject belongs to
 *               teacherId:
 *                 type: string
 *                 description: UUID of the teacher assigned to this subject
 *     responses:
 *       200:
 *         description: Subject updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Subject'
 *       400:
 *         description: Invalid input or missing required fields
 */

/**
 * @swagger
 * /api/admin/subject/{id}:
 *   delete:
 *     summary: Delete a subject
 *     tags:
 *       - Admin
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: UUID of the subject to delete
 *     responses:
 *       200:
 *         description: Subject deleted successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *       400:
 *         description: Could not delete subject (e.g., not found)
 */
router.put('/subject/:id', adminController.updateSubject);
router.delete('/subject/:id', adminController.deleteSubject);

/**
 * @swagger
 * /api/admin/stats:
 *   get:
 *     tags:
 *       - Admin
 *     summary: Retrieve quick dashboard statistics
 *     responses:
 *       200:
 *         description: An object with total classes, subjects, marksEntries, and idsCreated
 */
router.get('/stats', adminController.getStats);


module.exports = router;



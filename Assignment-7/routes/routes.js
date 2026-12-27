
const express = require("express");
const router = express.Router();

const db = require("../config/db");
const bcrypt = require("bcryptjs");


// ======================================
// 1. USERS MANAGEMENT
// ======================================

// 1. Get All Users
router.get("/users", async (req, res) => {
    try {
        const [result] = await db.query(
            "SELECT userId, name, email, phone, designation, role, status FROM users"
        );

        res.json(result);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});


// 2. Get User By ID
router.get("/users/id/:userId", async (req, res) => {
    try {
        const [result] = await db.query(
            "SELECT userId, name, email, phone, designation, role, status FROM users WHERE userId = ?",
            [req.params.userId]
        );

        if (result.length === 0) {
            return res.status(404).json({ message: "User not found" });
        }

        res.json(result[0]);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});


// 3. Get User By Email
router.get("/users/email/:email", async (req, res) => {
    try {
        const [result] = await db.query(
            "SELECT userId, name, email, phone, designation, role, status FROM users WHERE email = ?",
            [req.params.email]
        );

        if (result.length === 0) {
            return res.status(404).json({ message: "User not found" });
        }

        res.json(result[0]);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});


// 4. Create User
router.post("/users", async (req, res) => {
    try {
        const {
            name,
            email,
            password,
            phone,
            designation,
            role
        } = req.body;

        const hashedPassword = await bcrypt.hash(password, 10);

        const [result] = await db.query(
            `INSERT INTO users
            (name, email, password, phone, designation, role)
            VALUES (?, ?, ?, ?, ?, ?)`,
            [
                name,
                email,
                hashedPassword,
                phone,
                designation,
                role
            ]
        );

        res.status(201).json({
            message: "User created successfully",
            userId: result.insertId
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});


// 5. Update User
router.put("/users/:userId", async (req, res) => {
    try {
        const {
            name,
            phone,
            designation
        } = req.body;

        const [result] = await db.query(
            `UPDATE users
            SET name = ?, phone = ?, designation = ?
            WHERE userId = ?`,
            [
                name,
                phone,
                designation,
                req.params.userId
            ]
        );

        res.json({
            message: "User updated successfully",
            affectedRows: result.affectedRows
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});


// 6. Update User Status
router.patch("/users/:userId/status", async (req, res) => {
    try {
        const { status } = req.body;

        const [result] = await db.query(
            "UPDATE users SET status = ? WHERE userId = ?",
            [status, req.params.userId]
        );

        res.json({
            message: "User status updated",
            affectedRows: result.affectedRows
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});


// 7. Delete User
router.delete("/users/:userId", async (req, res) => {
    try {
        const [result] = await db.query(
            "DELETE FROM users WHERE userId = ?",
            [req.params.userId]
        );

        res.json({
            message: "User deleted successfully",
            affectedRows: result.affectedRows
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});


// ======================================
// 2. COURSES MANAGEMENT
// ======================================


// 1. Get All Courses
router.get("/courses", async (req, res) => {
    try {
        const [result] = await db.query(
            "SELECT * FROM courses"
        );

        res.json(result);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});


// 2. Get Course By ID
router.get("/courses/:courseId", async (req, res) => {
    try {
        const [result] = await db.query(
            "SELECT * FROM courses WHERE courseId = ?",
            [req.params.courseId]
        );

        if (result.length === 0) {
            return res.status(404).json({ message: "Course not found" });
        }

        res.json(result[0]);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});


// 3. Create Course
router.post("/courses", async (req, res) => {
    try {
        const {
            courseName,
            description,
            startDate,
            endDate,
            totalPlannedHours
        } = req.body;

        const [result] = await db.query(
            `INSERT INTO courses
            (courseName, description, startDate, endDate, totalPlannedHours)
            VALUES (?, ?, ?, ?, ?)`,
            [
                courseName,
                description,
                startDate,
                endDate,
                totalPlannedHours
            ]
        );

        res.status(201).json({
            message: "Course created successfully",
            courseId: result.insertId
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});


// 4. Update Course
router.put("/courses/:courseId", async (req, res) => {
    try {
        const {
            courseName,
            description,
            startDate,
            endDate,
            totalPlannedHours
        } = req.body;

        const [result] = await db.query(
            `UPDATE courses
            SET courseName = ?,
                description = ?,
                startDate = ?,
                endDate = ?,
                totalPlannedHours = ?
            WHERE courseId = ?`,
            [
                courseName,
                description,
                startDate,
                endDate,
                totalPlannedHours,
                req.params.courseId
            ]
        );

        res.json({
            message: "Course updated successfully",
            affectedRows: result.affectedRows
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});


// 5. Update Course Status
router.patch("/courses/:courseId/status", async (req, res) => {
    try {
        const { status } = req.body;

        const [result] = await db.query(
            "UPDATE courses SET status = ? WHERE courseId = ?",
            [status, req.params.courseId]
        );

        res.json({
            message: "Course status updated",
            affectedRows: result.affectedRows
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});


// 6. Delete Course
router.delete("/courses/:courseId", async (req, res) => {
    try {
        const [result] = await db.query(
            "DELETE FROM courses WHERE courseId = ?",
            [req.params.courseId]
        );

        res.json({
            message: "Course deleted successfully",
            affectedRows: result.affectedRows
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});


// 7. Get Courses By Status
router.get("/courses/status/:status", async (req, res) => {
    try {
        const [result] = await db.query(
            "SELECT * FROM courses WHERE status = ?",
            [req.params.status]
        );

        res.json(result);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});


// ======================================
// 3. MODULES MANAGEMENT
// ======================================


// 1. Get All Modules
router.get("/modules", async (req, res) => {
    try {
        const [result] = await db.query(
            "SELECT * FROM modules"
        );

        res.json(result);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});


// 2. Get Module By ID
router.get("/modules/:moduleId", async (req, res) => {
    try {
        const [result] = await db.query(
            "SELECT * FROM modules WHERE moduleId = ?",
            [req.params.moduleId]
        );

        if (result.length === 0) {
            return res.status(404).json({ message: "Module not found" });
        }

        res.json(result[0]);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});


// 3. Get Modules By Course
router.get("/modules/course/:courseId", async (req, res) => {
    try {
        const [result] = await db.query(
            "SELECT * FROM modules WHERE courseId = ?",
            [req.params.courseId]
        );

        res.json(result);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});


// 4. Create Module
router.post("/modules", async (req, res) => {
    try {
        const {
            courseId,
            moduleName,
            description,
            plannedHours
        } = req.body;

        const [result] = await db.query(
            `INSERT INTO modules
            (courseId, moduleName, description, plannedHours)
            VALUES (?, ?, ?, ?)`,
            [
                courseId,
                moduleName,
                description,
                plannedHours
            ]
        );

        res.status(201).json({
            message: "Module created successfully",
            moduleId: result.insertId
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});


// 5. Update Module
router.put("/modules/:moduleId", async (req, res) => {
    try {
        const {
            moduleName,
            description,
            plannedHours
        } = req.body;

        const [result] = await db.query(
            `UPDATE modules
            SET moduleName = ?,
                description = ?,
                plannedHours = ?
            WHERE moduleId = ?`,
            [
                moduleName,
                description,
                plannedHours,
                req.params.moduleId
            ]
        );

        res.json({
            message: "Module updated successfully",
            affectedRows: result.affectedRows
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});


// 6. Update Module Status
router.patch("/modules/:moduleId/status", async (req, res) => {
    try {
        const { status } = req.body;

        const [result] = await db.query(
            "UPDATE modules SET status = ? WHERE moduleId = ?",
            [status, req.params.moduleId]
        );

        res.json({
            message: "Module status updated",
            affectedRows: result.affectedRows
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});


// 7. Delete Module
router.delete("/modules/:moduleId", async (req, res) => {
    try {
        const [result] = await db.query(
            "DELETE FROM modules WHERE moduleId = ?",
            [req.params.moduleId]
        );

        res.json({
            message: "Module deleted successfully",
            affectedRows: result.affectedRows
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});


module.exports = router;

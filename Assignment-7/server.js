
const express = require('express')
const dotenv = require('dotenv')
const path = require('path')

// Load environment variables
dotenv.config({ path: path.join(__dirname, '.env') })

const db = require('./db')

const app = express()

// Middleware
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// ==================== USERS ====================

// 1. Get All Users
app.get("/users", async (req, res) => {
    try {
        const sql = "SELECT * FROM users"
        const [rows] = await db.execute(sql)
        res.json(rows)
    } catch (error) {
        console.error(error)
        res.status(500).json({ message: "Internal Server Error" })
    }
})

// 2. Get User By ID
app.get("/users/:userid", async (req, res) => {
    try {
        const sql = "SELECT * FROM users WHERE user_id=?"
        const [rows] = await db.execute(sql, [req.params.userid])

        res.json(rows.length > 0 ? rows[0] : null)
    } catch (error) {
        console.error(error)
        res.status(500).json({ message: "Internal Server Error" })
    }
})

// 3. Get User By Email
app.get("/users/email/:useremail", async (req, res) => {
    try {
        const sql = "SELECT * FROM users WHERE email=?"
        const [rows] = await db.execute(sql, [req.params.useremail])

        const user = rows.length > 0 ? rows[0] : null
        res.json(user)
    } catch (error) {
        console.error(error)
        res.status(500).json({ message: "Internal Server Error" })
    }
})

// 4. Create User
app.post("/users", async (req, res) => {
    try {
        const sql = `INSERT INTO users
        (name, email, password, phone, designation, role, status)
        VALUES (?, ?, ?, ?, ?, ?, ?)`

        const {
            name, email, password, phone,
            designation, role, status
        } = req.body || {}

        const [result] = await db.execute(sql, [
            name, email, password, phone,
            designation, role, status
        ])

        if (result.affectedRows === 1) {
            res.json({
                message: "User Created Successfully",
                userId: result.insertId
            })
        } else {
            res.json("User Not Created")
        }
    } catch (error) {
        console.error(error)
        res.status(500).json({ message: "Internal Server Error" })
    }
})

// 5. Update User
app.put("/users/:userid", async (req, res) => {
    try {
        const sql = `UPDATE users
        SET name=?, phone=?, designation=?
        WHERE user_id=?`

        const { name, phone, designation } = req.body || {}

        const [result] = await db.execute(sql, [
            name, phone, designation, req.params.userid
        ])

        if (result.affectedRows === 1) {
            res.json("User Updated Successfully")
        } else {
            res.json("User Not Updated")
        }
    } catch (error) {
        console.error(error)
        res.status(500).json({ message: "Internal Server Error" })
    }
})

// 6. Update User Status
app.put("/users/status/:userid", async (req, res) => {
    try {
        const sql = "UPDATE users SET status=? WHERE user_id=?"

        const { status } = req.body || {}

        const [result] = await db.execute(sql, [
            status, req.params.userid
        ])

        if (result.affectedRows === 1) {
            res.json("User Status Updated Successfully")
        } else {
            res.json("User Status Not Updated")
        }
    } catch (error) {
        console.error(error)
        res.status(500).json({ message: "Internal Server Error" })
    }
})

// 7. Delete User
app.delete("/users/:userid", async (req, res) => {
    try {
        const sql = "DELETE FROM users WHERE user_id=?"

        const [result] = await db.execute(sql, [req.params.userid])

        if (result.affectedRows === 1) {
            res.json("User Deleted Successfully")
        } else {
            res.json("User Not Deleted")
        }
    } catch (error) {
        console.error(error)
        res.status(500).json({ message: "Internal Server Error" })
    }
})


// ==================== COURSES ====================

// 1. Get All Courses
app.get("/courses", async (req, res) => {
    try {
        const sql = "SELECT * FROM courses"
        const [rows] = await db.execute(sql)
        res.json(rows)
    } catch (error) {
        console.error(error)
        res.status(500).json({ message: "Internal Server Error" })
    }
})

// 2. Get Course By ID
app.get("/courses/:courseid", async (req, res) => {
    try {
        const sql = "SELECT * FROM courses WHERE course_id=?"
        const [rows] = await db.execute(sql, [req.params.courseid])

        res.json(rows.length > 0 ? rows[0] : null)
    } catch (error) {
        console.error(error)
        res.status(500).json({ message: "Internal Server Error" })
    }
})

// 3. Create Course
app.post("/courses", async (req, res) => {
    try {
        const sql = `INSERT INTO courses
        (course_name, description, start_date, end_date, total_planned_hours)
        VALUES (?, ?, ?, ?, ?)`

        const {
            course_name, description, start_date,
            end_date, total_planned_hours
        } = req.body || {}

        const [result] = await db.execute(sql, [
            course_name, description, start_date,
            end_date, total_planned_hours
        ])

        if (result.affectedRows === 1) {
            res.json({
                message: "Course Created Successfully",
                courseId: result.insertId
            })
        } else {
            res.json("Course Not Created")
        }
    } catch (error) {
        console.error(error)
        res.status(500).json({ message: "Internal Server Error" })
    }
})

// 4. Update Course
app.put("/courses/:courseid", async (req, res) => {
    try {
        const sql = `UPDATE courses
        SET course_name=?, description=?, start_date=?,
            end_date=?, total_planned_hours=?
        WHERE course_id=?`

        const {
            course_name, description, start_date,
            end_date, total_planned_hours
        } = req.body || {}

        const [result] = await db.execute(sql, [
            course_name, description, start_date,
            end_date, total_planned_hours, req.params.courseid
        ])

        if (result.affectedRows === 1) {
            res.json("Course Updated Successfully")
        } else {
            res.json("Course Not Updated")
        }
    } catch (error) {
        console.error(error)
        res.status(500).json({ message: "Internal Server Error" })
    }
})

// 5. Update Course Status
app.put("/courses/status/:courseid", async (req, res) => {
    try {
        const sql = "UPDATE courses SET status=? WHERE course_id=?"

        const { status } = req.body || {}

        const [result] = await db.execute(sql, [
            status, req.params.courseid
        ])

        if (result.affectedRows === 1) {
            res.json("Course Status Updated Successfully")
        } else {
            res.json("Course Status Not Updated")
        }
    } catch (error) {
        console.error(error)
        res.status(500).json({ message: "Internal Server Error" })
    }
})

// 6. Delete Course
app.delete("/courses/:courseid", async (req, res) => {
    try {
        const sql = "DELETE FROM courses WHERE course_id=?"

        const [result] = await db.execute(sql, [req.params.courseid])

        if (result.affectedRows === 1) {
            res.json("Course Deleted Successfully")
        } else {
            res.json("Course Not Deleted")
        }
    } catch (error) {
        console.error(error)
        res.status(500).json({ message: "Internal Server Error" })
    }
})

// 7. Get Courses By Status
app.get("/courses/status/:status", async (req, res) => {
    try {
        const sql = "SELECT * FROM courses WHERE status=?"

        const [rows] = await db.execute(sql, [req.params.status])

        res.json(rows)
    } catch (error) {
        console.error(error)
        res.status(500).json({ message: "Internal Server Error" })
    }
})


// ==================== MODULES ====================

// 1. Get All Modules
app.get("/modules", async (req, res) => {
    try {
        const sql = "SELECT * FROM modules"
        const [rows] = await db.execute(sql)
        res.json(rows)
    } catch (error) {
        console.error(error)
        res.status(500).json({ message: "Internal Server Error" })
    }
})

// 2. Get Module By ID
app.get("/modules/:moduleid", async (req, res) => {
    try {
        const sql = "SELECT * FROM modules WHERE module_id=?"

        const [rows] = await db.execute(sql, [req.params.moduleid])

        res.json(rows.length > 0 ? rows[0] : null)
    } catch (error) {
        console.error(error)
        res.status(500).json({ message: "Internal Server Error" })
    }
})

// 3. Get Modules By Course
app.get("/modules/course/:courseid", async (req, res) => {
    try {
        const sql = "SELECT * FROM modules WHERE course_id=?"

        const [rows] = await db.execute(sql, [req.params.courseid])

        res.json(rows)
    } catch (error) {
        console.error(error)
        res.status(500).json({ message: "Internal Server Error" })
    }
})

// 4. Create Module
app.post("/modules", async (req, res) => {
    try {
        const sql = `INSERT INTO modules
        (course_id, module_name, description, planned_hours)
        VALUES (?, ?, ?, ?)`

        const {
            course_id, module_name, description, planned_hours
        } = req.body || {}

        const [result] = await db.execute(sql, [
            course_id, module_name, description, planned_hours
        ])

        if (result.affectedRows === 1) {
            res.json({
                message: "Module Created Successfully",
                moduleId: result.insertId
            })
        } else {
            res.json("Module Not Created")
        }
    } catch (error) {
        console.error(error)
        res.status(500).json({ message: "Internal Server Error" })
    }
})

// 5. Update Module
app.put("/modules/:moduleid", async (req, res) => {
    try {
        const sql = `UPDATE modules
        SET module_name=?, description=?, planned_hours=?
        WHERE module_id=?`

        const {
            module_name, description, planned_hours
        } = req.body || {}

        const [result] = await db.execute(sql, [
            module_name, description, planned_hours, req.params.moduleid
        ])

        if (result.affectedRows === 1) {
            res.json("Module Updated Successfully")
        } else {
            res.json("Module Not Updated")
        }
    } catch (error) {
        console.error(error)
        res.status(500).json({ message: "Internal Server Error" })
    }
})

// 6. Update Module Status
app.put("/modules/status/:moduleid", async (req, res) => {
    try {
        const sql = "UPDATE modules SET status=? WHERE module_id=?"

        const { status } = req.body || {}

        const [result] = await db.execute(sql, [
            status, req.params.moduleid
        ])

        if (result.affectedRows === 1) {
            res.json("Module Status Updated Successfully")
        } else {
            res.json("Module Status Not Updated")
        }
    } catch (error) {
        console.error(error)
        res.status(500).json({ message: "Internal Server Error" })
    }
})

// 7. Delete Module
app.delete("/modules/:moduleid", async (req, res) => {
    try {
        const sql = "DELETE FROM modules WHERE module_id=?"

        const [result] = await db.execute(sql, [req.params.moduleid])

        if (result.affectedRows === 1) {
            res.json("Module Deleted Successfully")
        } else {
            res.json("Module Not Deleted")
        }
    } catch (error) {
        console.error(error)
        res.status(500).json({ message: "Internal Server Error" })
    }
})


// ==================== START SERVER ====================

const PORT = process.env.PORT || 3000

app.listen(PORT, () => {
    console.log(`Server started at ${PORT}`)
})

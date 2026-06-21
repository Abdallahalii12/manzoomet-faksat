const { sql } = require("../config/db");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const register = async (req, res) => {
    const { username, password, role } = req.body;

    try {
        const passwordHash = await bcrypt.hash(password, 10);

        await sql.query`
            INSERT INTO Users (username, passwordhash, role)
            VALUES (${username}, ${passwordHash}, ${role})
        `;

        res.json({
            message: "User registered successfully"
        });

    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
};

const login = async (req, res) => {

    const { username, password } = req.body;

    try {

        const result = await sql.query`
            SELECT *
            FROM Users
            WHERE username = ${username}
        `;

        const user = result.recordset[0];

        if (!user) {
            return res.status(401).json({
                message: "Wrong username or password"
            });
        }

        const isMatch = await bcrypt.compare(password, user.PasswordHash);

        if (!isMatch) {
            return res.status(401).json({
                message: "Wrong username or password"
            });
        }

        const token = jwt.sign(
            {
                id: user.Id,
                username: user.Username,
                role: user.Role
            },
            "SECRET_KEY",
            { expiresIn: "1d" }
        );

        return res.json({
            message: "Login successful",
            token,
            user: {
                id: user.Id,
                username: user.Username,
                role: user.Role
            }
        });

    } catch (error) {
        return res.status(500).json({
            error: error.message
        });
    }
};




module.exports = { login,register};
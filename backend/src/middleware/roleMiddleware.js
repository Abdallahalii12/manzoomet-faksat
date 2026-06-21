const allowRoles = (role) => {
    return (req, res, next) => {
        try {
            if (!req.user) {
                return res.status(401).json({ message: "No user found" });
            }

            if (req.user.role !== role) {
                return res.status(403).json({ message: "Access denied" });
            }

            next();
        } catch (err) {
            return res.status(500).json({ message: err.message });
        }
    };
};

module.exports = allowRoles;
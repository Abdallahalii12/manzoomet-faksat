    const express = require("express");
    const cors = require("cors");

    const app = express();
    const faxDepartmentRoutes = require("./routes/faxDepartmentRoutes");

    app.use(cors());
    app.use(express.json());
    app.use(express.urlencoded({ extended: true }));



app.use(
        "/api/auth",require("./routes/authRoutes"));
app.use("/api/faxes",require("./routes/faxRoutes"));
app.use("/api/engineers",require("./routes/engineerRoutes"));

app.use("/api", faxDepartmentRoutes);


module.exports = app;
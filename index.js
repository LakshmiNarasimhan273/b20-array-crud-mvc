const express = require("express");
require("dotenv").config();
const productRoutes = require("./routes/ProductRoutes");
const userRoutes = require("./routes/UserRoutes");
const taskRoutes = require("./routes/TaskRoutes");

const app = express();

app.use(express.json());

app.use(productRoutes);
app.use(userRoutes);
app.use(taskRoutes);

const port = process.env.port;

app.listen(port, () => {
    console.log(`Server running on port - ${port}`);
})
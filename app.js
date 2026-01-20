const express = require("express");
const app = express();
const PORT = 3000;

app.set('view engine', 'ejs');
const indexRoute = require("./routes/indexRoutes");

app.use(express.urlencoded({ extended: true }));
app.use("/", indexRoute);

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
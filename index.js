import express from "express";
import 'dotenv/config';
import router from "./src/routers/index.router.js";

const PORT = process.env.PORT;

const app = express();

app.set('view engine', 'ejs');
app.set('views', './src/views');

app.use(express.static('./public'));

app.use(router);

app.listen(PORT, () => {
  console.log("Server is running on http://localhost:3000");
});
const express = require("express");

const { loggerMiddleware } = require("./middlewares/logger");
const bookRouter = require("./routes/book.routes");

const app = express();

const PORT = 8000;

//middleware (plugins)
app.use(express.json());

//Middleware A (own)

// app.use(function (req, res, next) {
//   console.log(`I am middleware A`);
//   next();
// });
// //Middleware B (own)
// app.use(function (req, res, next) {
//   console.log("Middleware B");
//   // return res.json({ message: `Boom ! i am middleware B` });
//   next();
// });

app.use(express.json());
app.use(loggerMiddleware);

app.use("/books", bookRouter);
app.listen(PORT, () => {
  console.log(`Server is running on PORT: ${PORT}`);
});

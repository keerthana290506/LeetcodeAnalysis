require("dotenv").config();

const app = require("./app");
const connectDB = require("./config/db")

const PORT = process.env.PORT || 5000;
connectDB();
console.log(process.env.GEMINI_API_KEY);



app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
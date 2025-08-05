import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import imageRouter from "./routes/imageRoute.js";
import path from "path"
import { connectDB } from "../Bg-Backend/config/db.js"

dotenv.config();    

const app = express();
const PORT = process.env.PORT || 4000;
const __dirname = path.resolve()

if(process.env.NODE_ENV !== "production"){
  app.use(
  cors({
    origin: "http://localhost:5173",
  }

  ));
}



app.use(express.json());

app.use("/api/images", imageRouter);

app.use(express.static(path.join(__dirname,"../Bg-Frontend/dist")))

if(process.env.NODE_ENV === "production"){
  app.get("*",(req, res) => {
  res.sendFile(path.join(__dirname, "../Bg-Frontend", "dist", "index.html"));
} )

}

connectDB().then(() => {
  app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
})
});

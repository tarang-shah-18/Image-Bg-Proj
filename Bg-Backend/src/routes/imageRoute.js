import express from "express";
import upload from "../middleware/multer.js";
import { removeBgImage } from "../controllers/imageController.js";

const imageRouter = express.Router();

imageRouter.post("/remove-bg", upload.single("image_file"), removeBgImage);

export default imageRouter;

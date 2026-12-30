import express from "express";
import { signin, signup } from "../controllers/auth.js";
import { createRequire } from 'module';

const require = createRequire(import.meta.url);

const router = express.Router();

//CREATE A USER
router.post("/signup", signup)

//SIGN IN
router.post("/signin", signin)


export default router;

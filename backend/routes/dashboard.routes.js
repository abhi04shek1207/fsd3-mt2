import { Router } from "express";
import { stats } from "../controllers/dashboard.controller.js";
export default Router().get("/", stats);

import { Router } from "express";
import {
  createProject,
  getProject,
  getProjects,
} from "../controllers/project_controller.ts";

const router = Router();

router.get("/", getProjects);
router.post("/", createProject);
router.get("/:id", getProject);
export default router;

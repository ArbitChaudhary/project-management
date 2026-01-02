import { Router } from "express";
import { getTeams } from "../controllers/teams.controller.ts";

const router = Router();

router.get("/", getTeams);

export default router;

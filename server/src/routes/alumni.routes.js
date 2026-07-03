import { Router } from "express";
import { createAlumni, deleteAlumni, listAlumni, updateAlumni } from "../controllers/alumni.controller.js";
import { requireAuth } from "../middleware/auth.js";

const router = Router();

router.use(requireAuth);
router.get("/", listAlumni);
router.post("/", createAlumni);
router.patch("/:id", updateAlumni);
router.delete("/:id", deleteAlumni);

export default router;

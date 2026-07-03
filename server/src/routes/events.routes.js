import { Router } from "express";
import { createEvent, deleteEvent, listEvents, updateEvent } from "../controllers/events.controller.js";
import { requireAuth } from "../middleware/auth.js";
import { requireRole } from "../middleware/roles.js";

const router = Router();

router.use(requireAuth);
router.get("/", listEvents);
router.post("/", requireRole("admin"), createEvent);
router.patch("/:id", requireRole("admin"), updateEvent);
router.delete("/:id", requireRole("admin"), deleteEvent);

export default router;

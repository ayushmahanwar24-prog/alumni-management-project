import { Router } from "express";
import { createEvent, deleteEvent, listEvents, updateEvent } from "../controllers/events.controller.js";
import { requireAuth } from "../middleware/auth.js";
import { requireRole } from "../middleware/roles.js";

const router = Router();

router.get("/", listEvents);
router.post("/", requireAuth, requireRole("admin"), createEvent);
router.patch("/:id", requireAuth, requireRole("admin"), updateEvent);
router.delete("/:id", requireAuth, requireRole("admin"), deleteEvent);

export default router;

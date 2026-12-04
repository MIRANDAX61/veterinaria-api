import { Router } from "express";
import {
  getAllMascotas,
  createMascota,
} from "../controllers/mascota.controllers.js";

const router: Router = Router();

router.get("/", getAllMascotas);
router.post("/", createMascota);

export default router;
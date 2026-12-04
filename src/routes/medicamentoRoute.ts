
import { Router } from "express";

import {
  getMedicamentos,
  getMedicamentoById,
  createMedicamento,
  updateMedicamento,
  deleteMedicamento,
} from "../controllers/medicamentos.controller.js";

import {
  validateCreateMedicamento,
  validateUpdateMedicamento,
} from "../middlewares/validate-medicamento.js";

const router: Router = Router();

router.get("/", getMedicamentos);
router.get("/:id", getMedicamentoById);
router.post("/", validateCreateMedicamento, createMedicamento);
router.put("/:id", validateUpdateMedicamento, updateMedicamento);
router.delete("/:id", deleteMedicamento);

export default router;

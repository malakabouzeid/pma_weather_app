import { Router } from "express";
import { exportCsv, exportJson, exportPdf } from "../controllers/exportController.js";

const router = Router();

router.get("/json", exportJson);
router.get("/csv", exportCsv);
router.get("/pdf", exportPdf);

export default router;

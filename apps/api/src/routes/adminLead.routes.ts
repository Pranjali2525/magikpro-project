import express from "express";
import multer from "multer";
import {
  getLeads,
  getLeadById,
  updateLeadStatus,
  assignLead,
  addLeadNote,
  updateLead,
  convertLeadToCustomer,
  setFollowUp,
  deleteLead,
  exportLeadsCSV,
  getLeadStats
} from "../controllers/AdminLeadController";
import {
  importLeads,
  downloadSampleCSV
} from "../controllers/AdminLeadImportController";
import { protect } from "../middleware/adminAuth.middleware";

const router = express.Router();
const upload = multer({ 
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 } 
});

router.use(protect);

router.get("/stats", getLeadStats);

router.get("/export/csv", exportLeadsCSV);

router.get("/sample-csv", downloadSampleCSV);
router.post("/import", upload.single('file'), importLeads);

router.route("/")
  .get(getLeads);

router.put("/:id/status", updateLeadStatus);
router.put("/:id/assign", assignLead);
router.post("/:id/notes", addLeadNote);
router.post("/:id/convert", convertLeadToCustomer);
router.put("/:id/followup", setFollowUp);

router.route("/:id")
  .get(getLeadById)
  .put(updateLead)
  .delete(deleteLead);

export default router;
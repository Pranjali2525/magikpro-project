import express from "express";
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
import { protect } from "../middleware/adminAuth.middleware";

const router = express.Router();

router.use(protect);

router.get("/stats", getLeadStats);

router.get("/export/csv", exportLeadsCSV);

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
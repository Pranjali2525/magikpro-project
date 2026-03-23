"use client";

import { Lead } from "@/types/lead.types";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Search, 
  Filter, 
  Download, 
  Upload, 
  Eye, 
  Edit2, 
  Trash2, 
  MessageSquare, 
  ArrowRight, 
  User, 
  Phone, 
  Mail, 
  MapPin, 
  Building2, 
  Calendar,
  CheckCircle2,
  X,
  ChevronDown
} from "lucide-react";
import LeadViewModal from "./LeadViewModal";
import LeadEditModal from "./LeadEditModal";
import AddNoteModal from "./AddNoteModal";
import ConfirmDialog from "@/components/common/ConfirmDialog";
import ConvertConfirmDialog from "@/components/common/ConvertConfirmDialog";

interface LeadTableProps {
  leads: Lead[];
  onStatusUpdate: (id: string, status: string) => Promise<boolean>;
  onAddNote: (id: string, text: string) => Promise<boolean>;
  onConvert: (id: string) => Promise<boolean>;
  onDelete: (id: string) => Promise<boolean>;
  onUpdate?: () => void;
  onImport?: () => void;
}

export default function LeadTable({
  leads,
  onStatusUpdate,
  onAddNote,
  onConvert,
  onDelete,
  onUpdate,
  onImport,
}: LeadTableProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [typeFilter, setTypeFilter] = useState<string>("");
  const [statusFilter, setStatusFilter] = useState<string>("");

  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const [viewModalOpen, setViewModalOpen] = useState(false);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [noteModalOpen, setNoteModalOpen] = useState(false);

  const [deleteConfirm, setDeleteConfirm] = useState<{
    isOpen: boolean;
    leadId: string;
    leadName: string;
  }>({
    isOpen: false,
    leadId: "",
    leadName: "",
  });

  const [convertConfirm, setConvertConfirm] = useState<{
    isOpen: boolean;
    leadId: string;
    leadName: string;
  }>({
    isOpen: false,
    leadId: "",
    leadName: "",
  });

  const handleView = (lead: Lead) => {
    setSelectedLead(lead);
    setViewModalOpen(true);
  };

  const handleEdit = (lead: Lead) => {
    setSelectedLead(lead);
    setEditModalOpen(true);
  };

  const handleAddNote = (lead: Lead) => {
    setSelectedLead(lead);
    setNoteModalOpen(true);
  };

  const handleStatusChange = async (id: string, status: string) => {
    await onStatusUpdate(id, status);
  };

  // const handleConvert = async (id: string, name: string) => {
  //   if (confirm(`Convert ${name} to customer?`)) {
  //     await onConvert(id);
  //   }
  // };

  // const handleDelete = async (id: string, name: string) => {
  //   if (confirm(`Are you sure you want to delete lead from ${name}?`)) {
  //     await onDelete(id);
  //   }
  // };

  const handleConvertClick = (id: string, name: string) => {
    setConvertConfirm({
      isOpen: true,
      leadId: id,
      leadName: name,
    });
  };

  const handleConfirmConvert = async () => {
    await onConvert(convertConfirm.leadId);
    setConvertConfirm({ isOpen: false, leadId: "", leadName: "" });
  };

  const handleCancelConvert = () => {
    setConvertConfirm({ isOpen: false, leadId: "", leadName: "" });
  };

  const handleDeleteClick = (id: string, name: string) => {
    setDeleteConfirm({
      isOpen: true,
      leadId: id,
      leadName: name,
    });
  };

  const handleConfirmDelete = async () => {
    await onDelete(deleteConfirm.leadId);
    setDeleteConfirm({ isOpen: false, leadId: "", leadName: "" });
  };

  const handleCancelDelete = () => {
    setDeleteConfirm({ isOpen: false, leadId: "", leadName: "" });
  };

  const handleExport = async () => {
    // Implement export functionality
    window.open("http://localhost:5000/api/admin/leads/export/csv", "_blank");
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "new":
        return "bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-900/20 dark:text-blue-400 dark:border-blue-800";
      case "contacted":
        return "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-900/20 dark:text-amber-400 dark:border-amber-800";
      case "qualified":
        return "bg-purple-50 text-purple-700 border-purple-200 dark:bg-purple-900/20 dark:text-purple-400 dark:border-purple-800";
      case "converted":
        return "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-900/20 dark:text-emerald-400 dark:border-emerald-800";
      case "lost":
        return "bg-slate-50 text-slate-700 border-slate-200 dark:bg-slate-800 dark:text-slate-400 dark:border-slate-700";
      default:
        return "bg-slate-50 text-slate-700 border-slate-200 dark:bg-slate-800 dark:text-slate-400 dark:border-slate-700";
    }
  };

  const getTypeInfo = (type: string) => {
    switch (type.toLowerCase()) {
      case "distributor":
        return { icon: Building2, label: "Distributor", color: "text-orange-600 bg-orange-50 dark:text-orange-400 dark:bg-orange-900/20" };
      case "contact":
        return { icon: User, label: "Contact", color: "text-blue-600 bg-blue-50 dark:text-blue-400 dark:bg-blue-900/20" };
      case "callback":
        return { icon: Phone, label: "Callback", color: "text-pink-600 bg-pink-50 dark:text-pink-400 dark:bg-pink-900/20" };
      case "newsletter":
        return { icon: Mail, label: "Newsletter", color: "text-indigo-600 bg-indigo-50 dark:text-indigo-400 dark:bg-indigo-900/20" };
      default:
        return { icon: MessageSquare, label: type, color: "text-slate-600 bg-slate-50 dark:text-slate-400 dark:bg-slate-800" };
    }
  };

  // Filter leads
  const filteredLeads = leads.filter((lead) => {
    const matchesSearch =
      lead.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      lead.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      lead.phone.includes(searchTerm) ||
      (lead.businessName &&
        lead.businessName.toLowerCase().includes(searchTerm.toLowerCase()));

    const matchesType = typeFilter ? lead.type === typeFilter : true;
    const matchesStatus = statusFilter ? lead.status === statusFilter : true;

    return matchesSearch && matchesType && matchesStatus;
  });

  return (
    <div className="space-y-6">
        {/* Filters Bar */}
        <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
            {/* Search */}
            <div className="relative w-full sm:max-w-md group">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-slate-400 dark:text-slate-500 group-focus-within:text-blue-500 transition-colors" />
              </div>
              <input
                type="text"
                placeholder="Search leads..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="block w-full pl-10 pr-10 py-3 border border-slate-200 dark:border-slate-700 rounded-xl leading-5 bg-white dark:bg-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 sm:text-sm shadow-sm transition-all hover:border-slate-300 dark:hover:border-slate-600"
              />
              {searchTerm && (
                <button 
                  onClick={() => setSearchTerm("")}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            <div className="flex flex-wrap gap-3 w-full sm:w-auto">
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="px-4 py-3 border border-slate-200 dark:border-slate-700 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50 bg-white dark:bg-slate-900 dark:text-slate-100 cursor-pointer"
            >
              <option value="">All Types</option>
              <option value="contact">Contact</option>
              <option value="distributor">Distributor</option>
              <option value="callback">Callback</option>
              <option value="newsletter">Newsletter</option>
            </select>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-4 py-3 border border-slate-200 dark:border-slate-700 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50 bg-white dark:bg-slate-900 dark:text-slate-100 cursor-pointer"
            >
              <option value="">All Status</option>
              <option value="new">New</option>
              <option value="contacted">Contacted</option>
              <option value="qualified">Qualified</option>
              <option value="converted">Converted</option>
              <option value="lost">Lost</option>
            </select>

            <div className="flex gap-2">
            <button
              onClick={onImport}
                className="flex items-center justify-center px-4 py-3 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-medium text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors shadow-sm"
              title="Import Leads"
            >
                <Upload className="w-4 h-4 mr-2" />
                Import
            </button>

            <button
              onClick={handleExport}
                className="flex items-center justify-center px-4 py-3 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-medium text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors shadow-sm"
                title="Export CSV"
            >
                <Download className="w-4 h-4 mr-2" />
                Export
            </button>
            </div>
          </div>
        </div>

        {/* Table */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200 dark:divide-slate-800">
            <thead className="bg-slate-50/80 dark:bg-slate-800/80 backdrop-blur-sm sticky top-0 z-10">
              <tr>
                <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                  Lead
                </th>
                <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                  Contact Info
                </th>
                <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                  Type
                </th>
                <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                  Status
                </th>
                <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                  Brand
                </th>
                <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                  Received
                </th>
                <th scope="col" className="px-6 py-4 text-right text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-slate-900 divide-y divide-slate-100 dark:divide-slate-800">
              <AnimatePresence>
              {filteredLeads.length === 0 ? (
                <tr>
                  <td
                    colSpan={7}
                    className="px-6 py-16 text-center text-slate-500 dark:text-slate-400"
                  >
                    <div className="flex flex-col items-center justify-center">
                      <div className="w-16 h-16 bg-slate-50 dark:bg-slate-800 rounded-full flex items-center justify-center mb-4">
                        <User className="w-8 h-8 opacity-50" />
                      </div>
                      <p className="text-lg font-medium text-slate-600 dark:text-slate-300">No leads found</p>
                      <p className="text-sm mt-1 max-w-xs mx-auto">Try adjusting your filters or import new leads.</p>
                    </div>
                  </td>
                </tr>
              ) : (
                filteredLeads.map((lead, index) => {
                  const typeInfo = getTypeInfo(lead.type);
                  const TypeIcon = typeInfo.icon;

                  return (
                  <motion.tr 
                    key={lead._id} 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="hover:bg-slate-50/80 dark:hover:bg-slate-800/50 transition-colors group"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center">
                        <div className="w-10 h-10 rounded-full bg-linear-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-bold shadow-md shadow-blue-200 dark:shadow-none shrink-0">
                          {lead.name.charAt(0).toUpperCase()}
                        </div>
                        <div className="ml-3">
                          <div className="text-sm font-bold text-slate-900 dark:text-white">
                            {lead.name}
                          </div>
                          {lead.businessName && (
                            <div className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1 mt-0.5">
                              <Building2 className="w-3 h-3" />
                              {lead.businessName}
                            </div>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex flex-col space-y-1">
                        <div className="flex items-center text-sm text-slate-600 dark:text-slate-300">
                          <Mail className="w-3.5 h-3.5 mr-2 text-slate-400" />
                          {lead.email}
                        </div>
                        <div className="flex items-center text-sm text-slate-600 dark:text-slate-300">
                          <Phone className="w-3.5 h-3.5 mr-2 text-slate-400" />
                          {lead.phone}
                        </div>
                      {lead.city && (
                          <div className="flex items-center text-xs text-slate-500 dark:text-slate-400">
                            <MapPin className="w-3.5 h-3.5 mr-2 text-slate-400" />
                            {lead.city}{lead.state ? `, ${lead.state}` : ''}
                          </div>
                      )}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${typeInfo.color}`}>
                        <TypeIcon className="w-3.5 h-3.5 mr-1.5" />
                        <span className="capitalize">
                          {typeInfo.label}
                        </span>
                      </div>
                    </td>
                   <td className="px-6 py-4">
                    <div className="relative inline-block">
                      <select
                      value={lead.status}
                      onChange={(e) =>
                      handleStatusChange(lead._id, e.target.value)
                    }
                      className={`text-xs font-medium px-3 py-1 pr-8 rounded-full border appearance-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-offset-1 dark:focus:ring-offset-slate-900 focus:ring-blue-500 transition-all ${getStatusColor(lead.status)}`}
                  >
                      <option value="new">New</option>
                      <option value="contacted">Contacted</option>
                      <option value="qualified">Qualified</option>
                      <option value="converted">Converted</option>
                      <option value="lost">Lost</option>
                    </select>

                 {/* Dropdown Icon */}
                    <ChevronDown
                      size={14}
                      className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-slate-700"
                    />
                   </div>
                  </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center">
                        {lead.brandId?.logo ? (
                          <img
                            src={lead.brandId.logo}
                            alt={lead.brandId.name}
                            className="w-6 h-6 rounded-full mr-2 object-cover ring-1 ring-slate-200 dark:ring-slate-700"
                          />
                        ) : (
                          <div
                            className="w-6 h-6 rounded-full mr-2 bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-xs font-bold text-slate-500"
                          >
                            {lead.brandId?.name?.charAt(0)}
                          </div>
                        )}
                        <span className="text-sm font-medium text-slate-700 dark:text-slate-300">{lead.brandId?.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-500 dark:text-slate-400">
                      <div className="flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5" />
                      {formatDate(lead.createdAt)}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <div className="flex items-center justify-end gap-1">
                      <button
                        onClick={() => handleView(lead)}
                          className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-colors"
                        title="View Details"
                      >
                          <Eye className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleAddNote(lead)}
                          className="p-2 text-slate-400 hover:text-amber-600 hover:bg-amber-50 dark:hover:bg-amber-900/20 rounded-lg transition-colors"
                        title="Add Note"
                      >
                          <MessageSquare className="w-4 h-4" />
                      </button>
                      {lead.status !== "converted" && (
                        <button
                          onClick={() =>
                            handleConvertClick(lead._id, lead.name)
                          }
                            className="p-2 text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-900/20 rounded-lg transition-colors"
                          title="Convert to Customer"
                        >
                            <CheckCircle2 className="w-4 h-4" />
                        </button>
                      )}
                      <button
                        onClick={() => handleEdit(lead)}
                          className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-900/20 rounded-lg transition-colors"
                        title="Edit Details"
                      >
                          <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDeleteClick(lead._id, lead.name)}
                          className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                        title="Delete"
                      >
                          <Trash2 className="w-4 h-4" />
                      </button>
                      </div>
                    </td>
                  </motion.tr>
                  );
                })
              )}
              </AnimatePresence>
            </tbody>
          </table>
        </div>

        {/* Footer */}
      </div>

      {/* Modals */}
      <AnimatePresence>
        {selectedLead && (
          <>
            <LeadViewModal
              isOpen={viewModalOpen}
              onClose={() => setViewModalOpen(false)}
              lead={selectedLead}
              onStatusUpdate={onStatusUpdate}
              onAddNote={onAddNote}
            />
            <LeadEditModal
              isOpen={editModalOpen}
              onClose={() => setEditModalOpen(false)}
              lead={selectedLead}
              onUpdate={onUpdate}
            />
            <AddNoteModal
              isOpen={noteModalOpen}
              onClose={() => setNoteModalOpen(false)}
              leadId={selectedLead._id}
              leadName={selectedLead.name}
              onAddNote={onAddNote}
            />
          </>
        )}
      </AnimatePresence>

      {/* ✅ Custom Confirm Dialog for Delete */}
      <ConfirmDialog
        isOpen={deleteConfirm.isOpen}
        title="Delete Lead"
        message={`Are you sure you want to delete lead from "${deleteConfirm.leadName}"?`}
        onConfirm={handleConfirmDelete}
        onCancel={handleCancelDelete}
      />

      {/* ✅ Custom Confirm Dialog for Convert */}
      <ConvertConfirmDialog
        isOpen={convertConfirm.isOpen}
        leadName={convertConfirm.leadName}
        onConfirm={handleConfirmConvert}
        onCancel={handleCancelConvert}
      />
    </div>
  );
}

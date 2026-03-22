"use client";

import { Lead } from "@/types/lead.types";
import { useState } from "react";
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
        return "bg-blue-100 text-blue-800";
      case "contacted":
        return "bg-yellow-100 text-yellow-800";
      case "qualified":
        return "bg-purple-100 text-purple-800";
      case "converted":
        return "bg-green-100 text-green-800";
      case "lost":
        return "bg-gray-100 text-gray-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "distributor":
        return "🏢";
      case "contact":
        return "📧";
      case "callback":
        return "📞";
      case "newsletter":
        return "📰";
      default:
        return "📋";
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
    <>
      <div className="bg-white-500 rounded-lg shadow overflow-hidden">
        {/* Filters Bar */}
        <div className="p-4 border-b bg-gray-50/60">
          <div className="flex flex-wrap items-center gap-3">
            {/* Search */}
            <div className="relative flex-1 min-w-65">
              <input
                type="text"
                placeholder="Search by name, email, phone, business..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="h-10 w-full rounded-xl border border-gray-200 bg-white pl-10 pr-4 text-sm text-gray-700 shadow-xs focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <svg
                className="absolute left-3 top-2.5 h-5 w-5 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </div>

            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="h-10 min-w-36 rounded-xl border border-gray-200 bg-white px-3 text-sm text-gray-700 shadow-xs focus:outline-none focus:ring-2 focus:ring-blue-500"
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
              className="h-10 min-w-36 rounded-xl border border-gray-200 bg-white px-3 text-sm text-gray-700 shadow-xs focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">All Status</option>
              <option value="new">New</option>
              <option value="contacted">Contacted</option>
              <option value="qualified">Qualified</option>
              <option value="converted">Converted</option>
              <option value="lost">Lost</option>
            </select>

            <button
              onClick={onImport}
              className="h-10 min-w-36 inline-flex items-center justify-center space-x-2 rounded-xl border border-gray-200 bg-white px-4 text-sm font-medium text-gray-700 shadow-xs transition hover:bg-gray-100"
              title="Import Leads"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0l-4 4m4-4v12"
                />
              </svg>
              <span>Import</span>
            </button>

            {/* Export Button */}
            <button
              onClick={handleExport}
              className="h-10 min-w-36 inline-flex items-center justify-center space-x-2 rounded-xl border border-gray-200 bg-white px-4 text-sm font-medium text-gray-700 shadow-xs transition hover:bg-gray-100"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                />
              </svg>
              <span>Export CSV</span>
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Lead
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Contact
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Type
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Brand
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Received
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredLeads.length === 0 ? (
                <tr>
                  <td
                    colSpan={7}
                    className="px-6 py-8 text-center text-gray-500"
                  >
                    No leads found
                  </td>
                </tr>
              ) : (
                filteredLeads.map((lead) => (
                  <tr key={lead._id} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <div className="flex items-center">
                        <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold">
                          {lead.name.charAt(0).toUpperCase()}
                        </div>
                        <div className="ml-3">
                          <div className="text-sm font-medium text-gray-900">
                            {lead.name}
                          </div>
                          {lead.businessName && (
                            <div className="text-xs text-gray-500">
                              {lead.businessName}
                            </div>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-gray-900">{lead.email}</div>
                      <div className="text-sm text-gray-500">{lead.phone}</div>
                      {lead.city && (
                        <div className="text-xs text-gray-400">{lead.city}</div>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm">
                        {getTypeIcon(lead.type)}{" "}
                        {lead.type.charAt(0).toUpperCase() + lead.type.slice(1)}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <select
                        value={lead.status}
                        onChange={(e) =>
                          handleStatusChange(lead._id, e.target.value)
                        }
                        className={`text-xs font-medium px-2 py-1 rounded-full border-0 ${getStatusColor(lead.status)}`}
                      >
                        <option value="new">New</option>
                        <option value="contacted">Contacted</option>
                        <option value="qualified">Qualified</option>
                        <option value="converted">Converted</option>
                        <option value="lost">Lost</option>
                      </select>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center">
                        {lead.brandId?.logo ? (
                          <img
                            src={lead.brandId.logo}
                            alt={lead.brandId.name}
                            className="w-5 h-5 rounded-full mr-2"
                          />
                        ) : (
                          <div
                            className={`w-5 h-5 rounded-full mr-2 ${
                              lead.brandId?.name === "MagikPro"
                                ? "bg-blue-500"
                                : "bg-green-500"
                            }`}
                          ></div>
                        )}
                        <span className="text-sm">{lead.brandId?.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-500">
                      {formatDate(lead.createdAt)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <button
                        onClick={() => handleView(lead)}
                        className="text-blue-600 hover:text-blue-900 mr-2"
                        title="View Details"
                      >
                        <svg
                          className="w-5 h-5"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                          />
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                          />
                        </svg>
                      </button>
                      <button
                        onClick={() => handleAddNote(lead)}
                        className="text-indigo-600 hover:text-indigo-900 mr-2"
                        title="Add Note"
                      >
                        <svg
                          className="w-5 h-5"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                          />
                        </svg>
                      </button>
                      {lead.status !== "converted" && (
                        <button
                          onClick={() =>
                            handleConvertClick(lead._id, lead.name)
                          }
                          className="text-green-600 hover:text-green-900 mr-2"
                          title="Convert to Customer"
                        >
                          <svg
                            className="w-5 h-5"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z"
                            />
                          </svg>
                        </button>
                      )}
                      <button
                        onClick={() => handleEdit(lead)}
                        className="text-indigo-600 hover:text-indigo-900 mr-2"
                        title="Edit Details"
                      >
                        <svg
                          className="w-5 h-5"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                          />
                        </svg>
                      </button>
                      <button
                        onClick={() => handleDeleteClick(lead._id, lead.name)}
                        className="text-red-600 hover:text-red-900"
                        title="Delete"
                      >
                        <svg
                          className="w-5 h-5"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                          />
                        </svg>
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Footer */}
        {/* <div className="px-6 py-4 border-t bg-gray-50">
          <div className="text-sm text-gray-600">
            Showing {filteredLeads.length} of {leads.length} leads
          </div>
        </div> */}
      </div>

      {/* Modals */}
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
    </>
  );
}

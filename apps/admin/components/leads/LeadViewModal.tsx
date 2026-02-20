"use client";

import { Lead } from "@/types/lead.types";
import { useState } from "react";

interface LeadViewModalProps {
  isOpen: boolean;
  onClose: () => void;
  lead: Lead;
  onStatusUpdate: (id: string, status: string) => Promise<boolean>;
  onAddNote: (id: string, text: string) => Promise<boolean>;
}

export default function LeadViewModal({ isOpen, onClose, lead, onStatusUpdate, onAddNote }: LeadViewModalProps) {
  const [newNote, setNewNote] = useState("");
  const [addingNote, setAddingNote] = useState(false);

  if (!isOpen) return null;

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString('en-US', {
      dateStyle: 'medium',
      timeStyle: 'short'
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "new": return "bg-blue-100 text-blue-800";
      case "contacted": return "bg-yellow-100 text-yellow-800";
      case "qualified": return "bg-purple-100 text-purple-800";
      case "converted": return "bg-green-100 text-green-800";
      case "lost": return "bg-gray-100 text-gray-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const handleAddNote = async () => {
    if (!newNote.trim()) return;
    setAddingNote(true);
    await onAddNote(lead._id, newNote);
    setNewNote("");
    setAddingNote(false);
  };

  const sortedNotes = [...(lead.notes || [])].sort((a, b) => 
  new Date(b.addedAt).getTime() - new Date(a.addedAt).getTime()
);

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="fixed inset-0 bg-black/50 bg-opacity-50" onClick={onClose} />
      
      <div className="relative min-h-screen flex items-center justify-center p-4">
        <div className="relative bg-white rounded-lg shadow-xl w-full max-w-4xl max-h-[90vh] overflow-y-auto">
          {/* Header */}
          <div className="sticky top-0 bg-white flex items-center justify-between p-4 border-b">
            <div>
              <h2 className="text-xl font-semibold text-gray-800">Lead Details</h2>
              <p className="text-sm text-gray-500">Received {formatDate(lead.createdAt)}</p>
            </div>
            <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Content */}
          <div className="p-6 space-y-6">
            {/* Status Bar */}
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(lead.status)}`}>
                  {lead.status.toUpperCase()}
                </span>
                <span className="text-sm text-gray-500">
                  {lead.type.charAt(0).toUpperCase() + lead.type.slice(1)}
                </span>
              </div>
              <select
                value={lead.status}
                onChange={(e) => onStatusUpdate(lead._id, e.target.value)}
                className="px-3 py-1 border rounded-lg text-sm"
              >
                <option value="new">New</option>
                <option value="contacted">Contacted</option>
                <option value="qualified">Qualified</option>
                <option value="converted">Converted</option>
                <option value="lost">Lost</option>
              </select>
            </div>

            {/* Two Column Layout */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Left Column - Contact Info */}
              <div className="space-y-4">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h3 className="font-medium mb-3">Contact Information</h3>
                  <div className="space-y-2">
                    <p><span className="text-gray-600">Name:</span> {lead.name}</p>
                    <p><span className="text-gray-600">Email:</span> {lead.email}</p>
                    <p><span className="text-gray-600">Phone:</span> {lead.phone}</p>
                    {lead.city && <p><span className="text-gray-600">City:</span> {lead.city}, {lead.state}</p>}
                  </div>
                </div>

                {lead.businessName && (
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h3 className="font-medium mb-3">Business Details</h3>
                    <div className="space-y-2">
                      <p><span className="text-gray-600">Business:</span> {lead.businessName}</p>
                      <p><span className="text-gray-600">Type:</span> {lead.businessType}</p>
                      <p><span className="text-gray-600">Turnover:</span> {lead.annualTurnover}</p>
                      {lead.existingBrands && lead.existingBrands.length > 0 && (
                        <p><span className="text-gray-600">Existing Brands:</span> {lead.existingBrands.join(", ")}</p>
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* Right Column - Message & Meta */}
              <div className="space-y-4">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h3 className="font-medium mb-3">Message</h3>
                  <p className="text-gray-700 whitespace-pre-wrap">{lead.message}</p>
                </div>

                <div className="bg-gray-50 p-4 rounded-lg">
                  <h3 className="font-medium mb-3">Meta Information</h3>
                  <div className="space-y-2 text-sm">
                    <p><span className="text-gray-600">Brand:</span> {lead.brandId?.name}</p>
                    <p><span className="text-gray-600">Source:</span> {lead.source}</p>
                    <p><span className="text-gray-600">IP Address:</span> {lead.ipAddress}</p>
                    <p><span className="text-gray-600">User Agent:</span> {lead.userAgent}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Notes Section */}
            <div className="border-t pt-4">
              <h3 className="font-medium mb-4">Notes & Activity</h3>
              
              {/* Add Note */}
              <div className="mb-4">
                <textarea
                  value={newNote}
                  onChange={(e) => setNewNote(e.target.value)}
                  placeholder="Add a note..."
                  rows={2}
                  className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <div className="flex justify-end mt-2">
                  <button
                    onClick={handleAddNote}
                    disabled={!newNote.trim() || addingNote}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
                  >
                    {addingNote ? "Adding..." : "Add Note"}
                  </button>
                </div>
              </div>

              {/* Notes List */}
              <div className="space-y-3">
                {sortedNotes && sortedNotes.length > 0 ? (
                  sortedNotes.map((note, index) => (
                    <div key={index} className="bg-gray-50 p-3 rounded-lg">
                      <p className="text-gray-700">{note.text}</p>
                      <p className="text-xs text-gray-500 mt-1">
                        Added by {note.addedBy?.name} on {formatDate(note.addedAt)}
                      </p>
                    </div>
                  ))
                ) : (
                  <p className="text-gray-500 text-center py-4">No notes yet</p>
                )}
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="sticky bottom-0 bg-white flex justify-end p-4 border-t">
            <button
              onClick={onClose}
              className="px-4 py-2 border rounded-lg text-gray-700 hover:bg-gray-50"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
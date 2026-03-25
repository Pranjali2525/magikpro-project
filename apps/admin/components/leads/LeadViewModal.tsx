"use client";

import { Lead } from "@/types/lead.types";
import { useState } from "react";
import { motion } from "framer-motion";
import { 
  X, User, Mail, Phone, MapPin, 
  Building2, Briefcase, IndianRupee, FileText, 
  Calendar, Clock, Globe, Shield, MessageSquare, 
  Send, CheckCircle2, AlertCircle 
} from "lucide-react";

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
      case "new": return "bg-blue-50 text-blue-700 border-blue-200";
      case "contacted": return "bg-amber-50 text-amber-700 border-amber-200";
      case "qualified": return "bg-purple-50 text-purple-700 border-purple-200";
      case "converted": return "bg-emerald-50 text-emerald-700 border-emerald-200";
      case "lost": return "bg-slate-50 text-slate-700 border-slate-200";
      default: return "bg-slate-50 text-slate-700 border-slate-200";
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
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm transition-opacity"
        onClick={onClose} 
      />
      
      <div className="relative min-h-screen flex items-center justify-center p-4">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          className="relative bg-white rounded-2xl shadow-2xl w-full max-w-5xl max-h-[90vh] overflow-hidden flex flex-col"
        >
          {/* Header */}
          <div className="relative bg-linear-to-r from-blue-600 to-indigo-600 p-6 sm:p-8 shrink-0">
            <div className="flex items-start justify-between relative z-10">
              <div className="text-white">
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 bg-white/20 backdrop-blur-md rounded-lg">
                    <User className="w-6 h-6 text-white" />
                  </div>
                  <h2 className="text-2xl font-bold tracking-tight">{lead.name}</h2>
                </div>
                <div className="flex items-center gap-4 text-blue-100 text-sm font-medium">
                  <span className="flex items-center gap-1.5"><Calendar className="w-4 h-4" /> Received {formatDate(lead.createdAt)}</span>
                  {lead.brandId && (
                    <span className="flex items-center gap-1.5 px-2 py-0.5 bg-white/10 rounded-full text-xs border border-white/10">
                      {lead.brandId.name}
                    </span>
                  )}
                </div>
              </div>
              <button
                onClick={onClose}
                className="p-2 bg-white/10 hover:bg-white/20 text-white rounded-full transition-colors backdrop-blur-md"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            {/* Decorative background circle */}
            <div className="absolute top-0 right-0 -mt-10 -mr-10 w-40 h-40 bg-white/10 rounded-full blur-2xl" />
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto p-6 sm:p-8 scrollbar-thin scrollbar-thumb-slate-200">
            {/* Status Bar */}
            <div className="flex flex-wrap items-center justify-between gap-4 mb-8 p-4 bg-slate-50 rounded-xl border border-slate-100">
              <div className="flex items-center gap-3">
                <span className={`px-3 py-1 rounded-full text-sm font-bold uppercase tracking-wider border ${getStatusColor(lead.status)}`}>
                  {lead.status}
                </span>
                <span className="text-sm text-slate-500 flex items-center gap-1.5 font-medium px-3 py-1 bg-white rounded-full border border-slate-200">
                  <Clock className="w-3.5 h-3.5" />
                  Type: {lead.type.charAt(0).toUpperCase() + lead.type.slice(1)}
                </span>
              </div>
              <select
                value={lead.status}
                onChange={(e) => onStatusUpdate(lead._id, e.target.value)}
                className={`px-4 py-2 text-sm font-medium border rounded-lg appearance-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-blue-500 transition-all ${getStatusColor(lead.status)}`}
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
                <div className="bg-white border border-slate-100 p-5 rounded-xl shadow-sm">
                  <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider mb-4 flex items-center gap-2">
                    <User className="w-4 h-4 text-blue-500" />
                    Contact Information
                  </h3>
                  <div className="space-y-3">
                    <div className="flex items-start gap-3 p-2 hover:bg-slate-50 rounded-lg transition-colors">
                      <User className="w-4 h-4 text-slate-400 mt-0.5" />
                      <div>
                        <span className="text-xs text-slate-500 block mb-0.5">Full Name</span>
                        <p className="text-sm font-medium text-slate-900">{lead.name}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 p-2 hover:bg-slate-50 rounded-lg transition-colors">
                      <Mail className="w-4 h-4 text-slate-400 mt-0.5" />
                      <div>
                        <span className="text-xs text-slate-500 block mb-0.5">Email Address</span>
                        <p className="text-sm font-medium text-slate-900 break-all">{lead.email}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 p-2 hover:bg-slate-50 rounded-lg transition-colors">
                      <Phone className="w-4 h-4 text-slate-400 mt-0.5" />
                      <div>
                        <span className="text-xs text-slate-500 block mb-0.5">Phone Number</span>
                        <p className="text-sm font-medium text-slate-900">{lead.phone}</p>
                      </div>
                    </div>
                    {lead.city && (
                      <div className="flex items-start gap-3 p-2 hover:bg-slate-50 rounded-lg transition-colors">
                        <MapPin className="w-4 h-4 text-slate-400 mt-0.5" />
                        <div>
                          <span className="text-xs text-slate-500 block mb-0.5">Location</span>
                          <p className="text-sm font-medium text-slate-900">{lead.city}{lead.state ? `, ${lead.state}` : ''}</p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {lead.businessName && (
                  <div className="bg-white border border-slate-100 p-5 rounded-xl shadow-sm">
                    <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider mb-4 flex items-center gap-2">
                      <Briefcase className="w-4 h-4 text-purple-500" />
                      Business Details
                    </h3>
                    <div className="space-y-3">
                      <div className="flex items-start gap-3 p-2 hover:bg-slate-50 rounded-lg transition-colors">
                        <Building2 className="w-4 h-4 text-slate-400 mt-0.5" />
                        <div>
                          <span className="text-xs text-slate-500 block mb-0.5">Company Name</span>
                          <p className="text-sm font-medium text-slate-900">{lead.businessName}</p>
                        </div>
                      </div>
                      {lead.businessType && (
                        <div className="flex items-start gap-3 p-2 hover:bg-slate-50 rounded-lg transition-colors">
                          <CheckCircle2 className="w-4 h-4 text-slate-400 mt-0.5" />
                          <div>
                            <span className="text-xs text-slate-500 block mb-0.5">Business Type</span>
                            <p className="text-sm font-medium text-slate-900">{lead.businessType}</p>
                          </div>
                        </div>
                      )}
                      {lead.annualTurnover && (
                        <div className="flex items-start gap-3 p-2 hover:bg-slate-50 rounded-lg transition-colors">
                          <IndianRupee className="w-4 h-4 text-slate-400 mt-0.5" />
                          <div>
                            <span className="text-xs text-slate-500 block mb-0.5">Annual Turnover</span>
                            <p className="text-sm font-medium text-slate-900">{lead.annualTurnover}</p>
                          </div>
                        </div>
                      )}
                      {lead.existingBrands && lead.existingBrands.length > 0 && (
                        <div className="flex items-start gap-3 p-2 hover:bg-slate-50 rounded-lg transition-colors">
                          <Building2 className="w-4 h-4 text-slate-400 mt-0.5" />
                          <div>
                            <span className="text-xs text-slate-500 block mb-0.5">Existing Brands</span>
                            <p className="text-sm font-medium text-slate-900">{lead.existingBrands.join(", ")}</p>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* Right Column - Message & Meta */}
              <div className="space-y-4">
                <div className="bg-slate-50 border border-slate-200 p-5 rounded-xl">
                  <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider mb-4 flex items-center gap-2">
                    <MessageSquare className="w-4 h-4 text-blue-500" />
                    Message
                  </h3>
                  <div className="bg-white p-4 rounded-lg border border-slate-200">
                    <p className="text-sm text-slate-600 whitespace-pre-wrap leading-relaxed">
                      {lead.message || "No message provided."}
                    </p>
                  </div>
                </div>

                <div className="bg-white border border-slate-100 p-5 rounded-xl shadow-sm">
                  <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider mb-4 flex items-center gap-2">
                    <Shield className="w-4 h-4 text-emerald-500" />
                    System Info
                  </h3>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center text-sm border-b border-slate-50 pb-2">
                      <span className="text-slate-500 flex items-center gap-2"><Globe className="w-3.5 h-3.5" /> Source</span>
                      <span className="font-medium text-slate-700">{lead.source}</span>
                    </div>
                    <div className="flex justify-between items-center text-sm border-b border-slate-50 pb-2">
                      <span className="text-slate-500 flex items-center gap-2"><Globe className="w-3.5 h-3.5" /> IP Address</span>
                      <code className="text-xs bg-slate-100 px-2 py-1 rounded font-mono text-slate-600">{lead.ipAddress}</code>
                    </div>
                    <div className="text-sm pt-1">
                      <span className="text-slate-500 block text-xs mb-1">User Agent</span>
                      <p className="text-xs text-slate-600 bg-slate-50 p-2 rounded border border-slate-100 font-mono break-all">{lead.userAgent}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Notes Section */}
            <div className="border-t border-slate-100 pt-6 mt-2">
              <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider mb-4 flex items-center gap-2">
                <FileText className="w-4 h-4 text-orange-500" />
                Notes & Timeline
              </h3>
              
              {/* Add Note */}
              <div className="mb-4">
                <textarea
                  value={newNote}
                  onChange={(e) => setNewNote(e.target.value)}
                  placeholder="Add a new note..."
                  rows={2}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all placeholder:text-slate-400 resize-none"
                />
                <div className="flex justify-end mt-2">
                  <button
                    onClick={handleAddNote}
                    disabled={!newNote.trim() || addingNote}
                    className="px-6 py-2 bg-blue-600 text-white rounded-xl text-sm font-medium hover:bg-blue-700 disabled:opacity-50 transition-all shadow-md shadow-blue-200 flex items-center gap-2"
                  >
                    <Send className="w-3.5 h-3.5" />
                    {addingNote ? "Adding..." : "Add Note"}
                  </button>
                </div>
              </div>

              {/* Notes List */}
              <div className="space-y-0 relative pl-4">
                <div className="absolute left-0 top-2 bottom-2 w-0.5 bg-slate-100" />
                {sortedNotes && sortedNotes.length > 0 ? (
                  sortedNotes.map((note, index) => (
                    <div key={index} className="relative pb-6 pl-6 last:pb-0">
                      <div className="absolute -left-1.25 top-1.5 h-3 w-3 rounded-full border-2 border-white bg-blue-500 ring-2 ring-blue-100" />
                      <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                        <p className="text-sm text-slate-700 leading-relaxed">{note.text}</p>
                        <div className="flex items-center gap-2 mt-2 text-xs text-slate-400">
                          <span className="font-medium text-slate-600">{note.addedBy?.name || "Admin"}</span>
                          <span>•</span>
                          <span>{formatDate(note.addedAt)}</span>
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-8 bg-slate-50 rounded-xl border border-dashed border-slate-200">
                    <MessageSquare className="w-8 h-8 text-slate-300 mx-auto mb-2" />
                    <p className="text-sm text-slate-500">No notes added yet</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="p-4 border-t border-slate-100 bg-white/50 backdrop-blur-md flex justify-end sticky bottom-0 z-10">
            <button
              onClick={onClose}
              className="px-6 py-2.5 border border-slate-200 rounded-xl text-slate-600 font-medium hover:bg-slate-50 transition-colors"
            >
              Close
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
import { Form } from "@shared/schema";
import React from "react";
import { 
  FileText, 
  FileEdit, 
  Download, 
  ExternalLink, 
  Copy 
} from "lucide-react";
import { format, formatDistanceToNow } from "date-fns";

interface FormCardProps {
  form: Form;
}

export default function FormCard({ form }: FormCardProps) {
  const getStatusBadge = () => {
    switch (form.status) {
      case "paid":
        return <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-light bg-zinc-900 text-white/70 border border-white/5">Paid</span>;
      case "draft":
        return <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-light bg-zinc-950 text-white/50 border border-white/5">Draft</span>;
      case "sent":
        return <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-light bg-zinc-900 text-white/70 border border-white/5">Sent</span>;
      case "template":
        return <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-light bg-zinc-900 text-white/70 border border-white/5">Template</span>;
      default:
        return null;
    }
  };
  
  const getFormIcon = () => {
    if (form.type === "invoice") {
      return <FileText className="h-5 w-5 text-white/50 mr-1.5" />;
    } else {
      return <FileText className="h-5 w-5 text-white/50 mr-1.5" />;
    }
  };
  
  const getTimeAgo = () => {
    try {
      return formatDistanceToNow(new Date(form.updatedAt), { addSuffix: true });
    } catch (e) {
      return "recently";
    }
  };

  return (
    <div className="border border-white/5 rounded-lg hover:border-white/10 transition-all duration-200 overflow-hidden bg-black">
      <div className="p-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center">
            {getFormIcon()}
            <span className="font-light text-white/90">{form.title}</span>
          </div>
          {getStatusBadge()}
        </div>
        <div className="space-y-1 text-sm">
          {form.recipient && (
            <div className="flex justify-between">
              <span className="text-white/40">Client:</span>
              <span className="text-white/80 font-light">{form.recipient}</span>
            </div>
          )}
          
          {form.amount && (
            <div className="flex justify-between">
              <span className="text-white/40">Amount:</span>
              <span className="text-white/80 font-light">{form.amount}</span>
            </div>
          )}
          
          {form.isTemplate && (
            <div className="flex justify-between">
              <span className="text-white/40">Fields:</span>
              <span className="text-white/80">5</span>
            </div>
          )}
          
          <div className="flex justify-between">
            <span className="text-white/40">
              {form.isTemplate ? "Last edited:" : "Date:"}
            </span>
            <span className="text-white/80">
              {format(new Date(form.updatedAt), "MMM d, yyyy")}
            </span>
          </div>
          
          {form.isTemplate && (
            <div className="flex justify-between">
              <span className="text-white/40">Uses:</span>
              <span className="text-white/80">12 times</span>
            </div>
          )}
        </div>
      </div>
      <div className="border-t border-white/5 bg-zinc-950 px-4 py-3 flex justify-between items-center">
        <span className="text-xs text-white/40">
          {form.createdBy === "ai" ? "Created by Glioth AI" : `Updated ${getTimeAgo()}`}
        </span>
        <div className="flex space-x-2">
          <button className="p-1 text-white/40 hover:text-white/70 transition-colors">
            <FileEdit className="h-4 w-4" />
          </button>
          {form.type === "invoice" ? (
            <button className="p-1 text-white/40 hover:text-white/70 transition-colors">
              <Download className="h-4 w-4" />
            </button>
          ) : form.isTemplate ? (
            <button className="p-1 text-white/40 hover:text-white/70 transition-colors">
              <Copy className="h-4 w-4" />
            </button>
          ) : (
            <button className="p-1 text-white/40 hover:text-white/70 transition-colors">
              <ExternalLink className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

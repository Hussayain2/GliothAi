import { Form } from "@shared/schema";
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
        return <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">Paid</span>;
      case "draft":
        return <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">Draft</span>;
      case "sent":
        return <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">Sent</span>;
      case "template":
        return <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">Template</span>;
      default:
        return null;
    }
  };
  
  const getFormIcon = () => {
    if (form.type === "invoice") {
      return <FileText className="h-5 w-5 text-primary-600 mr-1.5" />;
    } else {
      return <FileText className="h-5 w-5 text-blue-600 mr-1.5" />;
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
    <div className="border border-gray-200 rounded-lg hover:shadow-md transition-shadow overflow-hidden">
      <div className="p-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center">
            {getFormIcon()}
            <span className="font-medium text-gray-900">{form.title}</span>
          </div>
          {getStatusBadge()}
        </div>
        <div className="space-y-1 text-sm">
          {form.recipient && (
            <div className="flex justify-between">
              <span className="text-gray-500">Client:</span>
              <span className="text-gray-900 font-medium">{form.recipient}</span>
            </div>
          )}
          
          {form.amount && (
            <div className="flex justify-between">
              <span className="text-gray-500">Amount:</span>
              <span className="text-gray-900 font-medium">{form.amount}</span>
            </div>
          )}
          
          {form.isTemplate && form.content && 'fields' in form.content && (
            <div className="flex justify-between">
              <span className="text-gray-500">Fields:</span>
              <span className="text-gray-900">{form.content.fields}</span>
            </div>
          )}
          
          <div className="flex justify-between">
            <span className="text-gray-500">
              {form.isTemplate ? "Last edited:" : "Date:"}
            </span>
            <span className="text-gray-900">
              {format(new Date(form.updatedAt), "MMM d, yyyy")}
            </span>
          </div>
          
          {form.isTemplate && 'uses' in form.content && (
            <div className="flex justify-between">
              <span className="text-gray-500">Uses:</span>
              <span className="text-gray-900">{form.content.uses} times</span>
            </div>
          )}
        </div>
      </div>
      <div className="border-t border-gray-200 bg-gray-50 px-4 py-3 flex justify-between items-center">
        <span className="text-xs text-gray-500">
          {form.createdBy === "ai" ? "Created by Glioth AI" : `Updated ${getTimeAgo()}`}
        </span>
        <div className="flex space-x-2">
          <button className="p-1 text-gray-500 hover:text-primary-600">
            <FileEdit className="h-4 w-4" />
          </button>
          {form.type === "invoice" ? (
            <button className="p-1 text-gray-500 hover:text-primary-600">
              <Download className="h-4 w-4" />
            </button>
          ) : form.isTemplate ? (
            <button className="p-1 text-gray-500 hover:text-primary-600">
              <Copy className="h-4 w-4" />
            </button>
          ) : (
            <button className="p-1 text-gray-500 hover:text-primary-600">
              <ExternalLink className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

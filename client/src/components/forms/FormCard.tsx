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
        return <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-medium bg-accent/30 text-accent-foreground">Paid</span>;
      case "draft":
        return <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-medium bg-muted/60 text-muted-foreground">Draft</span>;
      case "sent":
        return <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-medium bg-accent/30 text-accent-foreground">Sent</span>;
      case "template":
        return <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-medium bg-accent/30 text-accent-foreground">Template</span>;
      default:
        return null;
    }
  };
  
  const getFormIcon = () => {
    if (form.type === "invoice") {
      return <FileText className="h-5 w-5 text-primary/70 mr-1.5" />;
    } else {
      return <FileText className="h-5 w-5 text-primary/70 mr-1.5" />;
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
    <div className="border border-border/50 rounded-lg hover:border-border hover:shadow-sm transition-all duration-200 overflow-hidden bg-background">
      <div className="p-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center">
            {getFormIcon()}
            <span className="font-medium text-foreground">{form.title}</span>
          </div>
          {getStatusBadge()}
        </div>
        <div className="space-y-1 text-sm">
          {form.recipient && (
            <div className="flex justify-between">
              <span className="text-muted-foreground">Client:</span>
              <span className="text-foreground font-medium">{form.recipient}</span>
            </div>
          )}
          
          {form.amount && (
            <div className="flex justify-between">
              <span className="text-muted-foreground">Amount:</span>
              <span className="text-foreground font-medium">{form.amount}</span>
            </div>
          )}
          
          {form.isTemplate && form.content && typeof form.content === 'object' && form.content !== null && 'fields' in form.content && (
            <div className="flex justify-between">
              <span className="text-muted-foreground">Fields:</span>
              <span className="text-foreground">{String(form.content.fields)}</span>
            </div>
          )}
          
          <div className="flex justify-between">
            <span className="text-muted-foreground">
              {form.isTemplate ? "Last edited:" : "Date:"}
            </span>
            <span className="text-foreground">
              {format(new Date(form.updatedAt), "MMM d, yyyy")}
            </span>
          </div>
          
          {form.isTemplate && form.content && typeof form.content === 'object' && form.content !== null && 'uses' in form.content && (
            <div className="flex justify-between">
              <span className="text-muted-foreground">Uses:</span>
              <span className="text-foreground">{String(form.content.uses)} times</span>
            </div>
          )}
        </div>
      </div>
      <div className="border-t border-border/30 bg-muted/20 px-4 py-3 flex justify-between items-center">
        <span className="text-xs text-muted-foreground">
          {form.createdBy === "ai" ? "Created by Glioth AI" : `Updated ${getTimeAgo()}`}
        </span>
        <div className="flex space-x-2">
          <button className="p-1 text-muted-foreground hover:text-foreground transition-colors">
            <FileEdit className="h-4 w-4" />
          </button>
          {form.type === "invoice" ? (
            <button className="p-1 text-muted-foreground hover:text-foreground transition-colors">
              <Download className="h-4 w-4" />
            </button>
          ) : form.isTemplate ? (
            <button className="p-1 text-muted-foreground hover:text-foreground transition-colors">
              <Copy className="h-4 w-4" />
            </button>
          ) : (
            <button className="p-1 text-muted-foreground hover:text-foreground transition-colors">
              <ExternalLink className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

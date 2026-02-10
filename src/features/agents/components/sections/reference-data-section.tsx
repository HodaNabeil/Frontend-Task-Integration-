import { useRef, useState } from "react";
import { useFormContext } from "react-hook-form";
import { Upload, FileText, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CollapsibleSection } from "../collapsible-section";
import { AgentFormData } from "@/types/agent";

interface ReferenceDataSectionProps {
    selectedFiles: File[];
    onFilesChange: (files: File[]) => void;
}

export function ReferenceDataSection({ selectedFiles, onFilesChange }: ReferenceDataSectionProps) {
    const { watch, setValue } = useFormContext<AgentFormData>();
    const [isDragging, setIsDragging] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const attachments = watch("attachments") || [];

    const handleFiles = (files: FileList | null) => {
        if (!files) return;
        const fileArray = Array.from(files);
        onFilesChange([...selectedFiles, ...fileArray]);
    };

    const removeSelectedFile = (index: number) => {
        onFilesChange(selectedFiles.filter((_, i) => i !== index));
    };

    const removeExistingAttachment = (index: number) => {
        setValue("attachments", attachments.filter((_, i) => i !== index));
    };

    return (
        <CollapsibleSection
            title="Reference Data"
            description="Enhance your agent's knowledge base with uploaded files."
        >
            <div className="space-y-4">
                <div
                    className={`relative rounded-lg border-2 border-dashed p-8 text-center transition-colors cursor-pointer hover:border-primary/50 ${isDragging ? "border-primary bg-primary/5" : "border-muted-foreground/25"}`}
                    onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
                    onDragLeave={(e) => { e.preventDefault(); setIsDragging(false); }}
                    onDrop={(e) => { e.preventDefault(); setIsDragging(false); handleFiles(e.dataTransfer.files); }}
                    onClick={() => fileInputRef.current?.click()}
                >
                    <input
                        ref={fileInputRef}
                        type="file"
                        className="hidden"
                        multiple
                        onChange={(e) => handleFiles(e.target.files)}
                    />
                    <div className="flex flex-col items-center gap-2">
                        <div className="p-3 rounded-full bg-primary/10">
                            <Upload className="h-6 w-6 text-primary" />
                        </div>
                        <div>
                            <p className="text-sm font-semibold text-foreground">
                                Click to upload or drag and drop
                            </p>
                            <p className="text-xs text-muted-foreground mt-1">
                                PDF, DOCX, TXT (max. 10MB)
                            </p>
                        </div>
                    </div>
                </div>

                {(attachments.length > 0 || selectedFiles.length > 0) ? (
                    <div className="grid gap-3">
                        {/* Files to be uploaded */}
                        {selectedFiles.map((file, i) => (
                            <div key={`new-${i}`} className="flex items-center justify-between rounded-lg border p-3 bg-primary/5 border-primary/20 transition-colors">
                                <div className="flex items-center gap-2 min-w-0">
                                    <div className="p-2 rounded bg-primary/10">
                                        <FileText className="h-4 w-4 text-primary" />
                                    </div>
                                    <div className="flex flex-col">
                                        <span className="text-sm font-medium truncate">{file.name}</span>
                                        <span className="text-xs text-primary/70 italic">Ready to upload</span>
                                    </div>
                                </div>
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    className="h-8 w-8 text-muted-foreground hover:text-destructive"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        removeSelectedFile(i);
                                    }}
                                >
                                    <X className="h-4 w-4" />
                                </Button>
                            </div>
                        ))}

                        {/* Existing Attachments */}
                        {attachments.map((id, i) => (
                            <div key={`existing-${i}`} className="flex items-center justify-between rounded-lg border p-3 hover:bg-muted/50 transition-colors">
                                <div className="flex items-center gap-2 min-w-0">
                                    <div className="p-2 rounded bg-muted">
                                        <FileText className="h-4 w-4 text-muted-foreground" />
                                    </div>
                                    <div className="flex flex-col">
                                        <span className="text-sm font-medium truncate">{id}</span>
                                        <span className="text-xs text-muted-foreground">Uploaded Attachment</span>
                                    </div>
                                </div>
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    className="h-8 w-8 text-muted-foreground hover:text-destructive"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        removeExistingAttachment(i);
                                    }}
                                >
                                    <X className="h-4 w-4" />
                                </Button>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="flex flex-col items-center justify-center py-10 rounded-lg border border-dashed border-muted-foreground/15 bg-muted/5">
                        <FileText className="h-10 w-10 text-muted-foreground/20 mb-3" />
                        <p className="text-sm text-muted-foreground">No files selected yet</p>
                    </div>
                )}
            </div>
        </CollapsibleSection>
    );
}

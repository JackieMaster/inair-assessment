import type { Project } from "@/types/project";
import { Badge } from "@/components/ui/badge";
import {Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { formatCurrency, formatDate, statusVariant } from "@/lib/utils";

interface Props {
    project: Project | null;
    open: boolean;
    onOpenChange: (open: boolean) => void;
}

export function ProjectDetailDialg({ project, open, onOpenChange }: Props) {
    if(!project) return null;

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>{project.name}</DialogTitle>
                </DialogHeader>
                <div>
                    <Row label="Client" value={project.client?.name ?? "-"} />
                    <Row label="Status" value={<Badge variant={statusVariant(project.status)}>{project.status}</Badge>} />
                    <Row label="Due Date" value={formatDate(project.dueDate)} />
                    <Row label="Budget" value={formatCurrency(project.budget)} />
                </div>
           </DialogContent>

        </Dialog>
    );
}

function Row({ label, value }: { label: string; value: React.ReactNode }) {
    return(
        <div>
            <div className="text-muted-foreground">{label}</div>
            <div>{value}</div>
        </div>
    );
}
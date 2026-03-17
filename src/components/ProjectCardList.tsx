import type { Project, ProjectStatus } from "@/types/project";
import { Card, CardContent, CardTitle, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { formatCurrency, formatDate, statusVariant } from "@/lib/utils";

interface Props {
    projects: Project[];
    onCardClick: (p: Project) => void;
}


export function ProjectCardList({projects, onCardClick}: Props) {
    if(!projects) return <p>No projects found.</p>;

    return (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((p) => (
                <button
                key={p.id}
                type="button"
                onClick={() => onCardClick(p)}
                className="text-left"
                >
                    <Card>
                        <CardHeader>
                            <CardTitle className="text-base flex items-center justify-between gap-2">
                                <span>{p.name}</span>
                                <Badge variant={statusVariant(p.status)}>{p.status}</Badge>
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div>Client: {p.client?.name ?? "-"}</div>
                            <div>Due: {formatDate(p.dueDate)}</div>
                            <div>Budget: {formatCurrency(p.budget)}</div>
                        </CardContent>
                    </Card>
                </button>
            ))}
        </div>
    );
}
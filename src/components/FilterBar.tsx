import type { Project, ProjectStatus } from "@/types/project";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const STATUSES: ProjectStatus[] = ["Active", "On Hold", "Completed"];

interface Props {
    query: string;
    onQueryChange: (value: string) => void;
    selectedStatuses: Set<ProjectStatus>;
    onToggleStatus: (status: ProjectStatus) => void;
    visibleCount: number;
    totalCount: number;
}

export function FilterBar({
    query,
    onQueryChange,
    selectedStatuses,
    onToggleStatus,
    visibleCount,
    totalCount,
}: Props) {
    return (
        <div>
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <Input
                value={query}
                onChange={(e) => onQueryChange(e.target.value)}
                placeholder="Search by project name"
                className="sm:max-w-xs"
                />

                <div className="flex flex-wrap gap-2">
                    {STATUSES.map((status) => (
                        <Button
                        key={status}
                        size="sm"
                        variant={selectedStatuses.has(status) ? "default" : "outline"}
                        onClick={() => onToggleStatus(status)}
                        >
                            {status}
                        </Button>
                    ))}
                </div>
            </div>
            <p className="text-xs mt-1">Showing {visibleCount} of {totalCount} projects</p>
        </div>
    );
}
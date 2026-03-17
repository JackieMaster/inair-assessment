import { useEffect, useMemo, useState } from "react";
import { ProjectStatus, type Project, type ProjectsResponse } from "@/types/project";
import { ProjectCardList } from "@/components/ProjectCardList";
import { FilterBar } from "@/components/FilterBar";
import { ProjectDetailDialg } from "@/components/ProjectDetailDialog";

const API_URL = "/api/projects.json";

function App() {

  const [projects, setProjects] = useState<Project[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);


  const [query, setQuery] = useState<string>("");
  const [selectedStatuses, setSelectedStatuses] = useState<Set<ProjectStatus>>(() => new Set());

  const [isDetailOpen, setIsDetailOpen] = useState<boolean>(false);
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  useEffect(() => {
    (async () => {
      try {
        const response = await fetch(API_URL);
        const data: ProjectsResponse = await response.json();
        setProjects(data.projects ?? []);
        
      } catch {
        setProjects([]);
      } finally {
        setIsLoading(false);
      }
    }) ();
  }, []);

  const filteredProjects = useMemo(() => {
    let reuslt = projects;

    const q = query.trim().toLowerCase();
    if(q) reuslt = reuslt.filter((p) => p.name.toLowerCase().includes(q));

    if(selectedStatuses.size) {
      reuslt = reuslt.filter((p) => selectedStatuses.has(p.status));
    }

    return reuslt;
  }, [projects, query, selectedStatuses]);

  const toggleStatus = (status: ProjectStatus) => {
    setSelectedStatuses((prev) => {
      const next = new Set(prev);
      next.has(status) ? next.delete(status) : next.add(status);
      return next;
    })
  }

  const handleCardClick = (project: Project) => {
    setActiveProject(project);
    setIsDetailOpen(true);
  };


  if(isLoading) return <p>Loading Projects...</p>;

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="mx-auto max-w-6xl">
        <h1 className="text-3xl font-bold tracking-tight">
          Projects Dashboard
        </h1>
        <p className="mt-1 text-muted-foreground">
          Start building here. The API is available at{" "}
          <code className="rounded bg-muted px-1.5 py-0.5 text-sm">
            /api/projects.json
          </code>
        </p>

        {/* Your implementation goes here */}
        <FilterBar
        query={query}
        onQueryChange={setQuery}
        selectedStatuses={selectedStatuses}
        onToggleStatus={toggleStatus}
        visibleCount={filteredProjects.length}
        totalCount={projects.length}
        />

        <ProjectCardList projects={filteredProjects} onCardClick={handleCardClick}/>

        <ProjectDetailDialg
        project={activeProject}
        open={isDetailOpen}
        onOpenChange={setIsDetailOpen}
        />
      </div>
    </div>
  );
}

export default App;

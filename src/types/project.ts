export type ProjectStatus = "Active" | "On Hold" | "Completed";

export interface Client {
  id: string;
  name: string;
}

export interface Project {
  id: string;
  name: string;
  client: Client | null;
  status: ProjectStatus;
  dueDate: string | null;
  budget: number | null;
}

export interface ProjectsResponse {
  projects: Project[];
}

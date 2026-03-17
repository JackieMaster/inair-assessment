import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import type { Project } from "@/types/project"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(v: string | null): string {
    if(!v) return "-";
    return new Date(v).toLocaleDateString();
}

export function formatCurrency(v: number | null): string {
    if(v == null) return "-";
    return v.toLocaleString(undefined, {
        style: "currency",
        currency: "USD",
        maximumFractionDigits: 0,
    })
}

export function statusVariant(status: Project["status"]) : "default" | "secondary" | "outline" {
    if(status === "Active") return "default";
    if(status === "On Hold") return "secondary";
    return "outline";
}

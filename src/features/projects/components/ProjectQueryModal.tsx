"use client";

import { useEffect, useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { LATEST_PROJECTS } from "@/features/projects/constants/latest-projects";
import { ProjectDetail } from "@/features/projects/components/ProjectDetail";

interface ProjectQueryModalProps {
  enabled?: boolean;
}

export function ProjectQueryModal({ enabled = true }: ProjectQueryModalProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const projectId = useMemo(() => {
    const id = searchParams?.get("project");
    return id || null;
  }, [searchParams]);

  const open = enabled && mounted && pathname === "/" && !!projectId;

  useEffect(() => {
    if (open && LATEST_PROJECTS.ko.some((project) => project.id === projectId)) {
      window.dispatchEvent(new CustomEvent("project-view", { detail: projectId }));
    }
  }, [open, projectId]);

  if (!open) return null;

  const isBackoffice = projectId === "admin-initial-setup";

  return (
    <Dialog
      open
      onOpenChange={(nextOpen) => {
        if (nextOpen) return;

        const next = new URLSearchParams(searchParams?.toString());
        next.delete("project");

        const qs = next.toString();
        const href = qs ? `/?${qs}#projects` : "/#projects";
        router.push(href, { scroll: false });
      }}
    >
      <DialogContent
        className={
          isBackoffice
            ? "max-w-[1440px] w-[calc(100vw-1rem)] sm:w-[calc(100vw-2rem)] p-0 pt-12 rounded-lg [&>button]:top-2 [&>button]:right-2 [&>button]:bg-background [&>button]:p-2 [&>button]:opacity-100 [&>button]:z-10"
            : "max-w-5xl w-[calc(100vw-2rem)] p-0 rounded-lg [&>button]:bg-background [&>button]:p-2 [&>button]:right-2 [&>button]:top-2 [&>button]:z-10"
        }
        onOpenAutoFocus={(event) => {
          event.preventDefault();
          (event.target as HTMLElement)
            .querySelector<HTMLElement>("[data-project-scroll]")
            ?.focus({ preventScroll: true });
        }}
        onCloseAutoFocus={
          isBackoffice
            ? (event) => {
                const link = document.querySelector<HTMLElement>(
                  '.work-row[href*="admin-initial-setup"]'
                );
                if (link) {
                  event.preventDefault();
                  link.focus({ preventScroll: true });
                }
              }
            : undefined
        }
      >
        <DialogTitle className="sr-only">Project details</DialogTitle>
        <div
          data-project-scroll=""
          tabIndex={-1}
          className={
            isBackoffice
              ? "min-w-0 max-h-[calc(92dvh-3rem)] overflow-auto overscroll-contain scroll-pt-2 outline-none"
              : "min-w-0 max-h-[88dvh] overflow-auto overscroll-contain outline-none"
          }
        >
          <ProjectDetail
            showBackButton={false}
            projectId={projectId ?? undefined}
          />
        </div>
      </DialogContent>
    </Dialog>
  );
}

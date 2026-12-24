"use client";

import {
  PROJECTS,
  PROJECT_CONTENT,
} from "@/features/projects/constants/project-data";
import { notFound, useParams } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github, ArrowLeft } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import BackofficeDemo from "./backoffice/BackofficeDemo";
import { useLanguage } from "@/components/language-provider";

function renderTextWithLinks(text: string) {
  const urlRegex = /(https?:\/\/[^\s]+)/g;
  const parts = text.split(urlRegex);

  return parts.map((part, index) => {
    if (urlRegex.test(part)) {
      return (
        <a
          key={`${part}-${index}`}
          href={part}
          target="_blank"
          rel="noreferrer"
          className="text-primary underline underline-offset-4 pointer-events-auto"
        >
          {part}
        </a>
      );
    }

    return <span key={`${part}-${index}`}>{part}</span>;
  });
}

interface ProjectDetailProps {
  showBackButton?: boolean;
  projectId?: string;
}

export function ProjectDetail({
  showBackButton = true,
  projectId,
}: ProjectDetailProps) {
  const params = useParams();
  const { language } = useLanguage();

  const id = projectId ?? (params?.id as string);
  const project = PROJECTS[language].find((p) => p.id === id);
  const content = PROJECT_CONTENT[language];

  if (!project) {
    notFound();
  }

  const sectionLabels =
    language === "ko"
      ? {
          problem: "문제",
          process: "해결 과정",
          result: "결과",
        }
      : {
          problem: "Problem",
          process: "Approach",
          result: "Outcome",
        };

  const problemItems = project.details
    ? project.details.problem?.length
      ? project.details.problem
      : [project.details.overview]
    : [];

  const processItems = project.details
    ? Array.from(
        new Set([
          ...(project.details.solution ?? []),
          ...(project.details.problemSolving ?? []),
          ...project.details.role,
          ...project.details.features,
        ])
      ).slice(0, 7)
    : [];

  const resultItems = project.details?.achievements ?? [];

  const studies =
    project.cases ??
    (project.details
      ? [
          {
            title: project.title,
            problem: problemItems,
            solution: processItems,
            achievements: resultItems,
          },
        ]
      : []);

  const isBackoffice = project.id === "admin-initial-setup";

  const SectionHeading = studies.length > 1 ? "h3" : "h2";

  return (
    <div
      className={
        isBackoffice
          ? "container max-w-[1440px] px-4 pb-7 sm:px-7"
          : "container max-w-4xl py-12 md:py-20"
      }
    >
      {showBackButton && (
        <div className={isBackoffice ? "my-5" : "mb-8"}>
          <Button asChild variant="ghost" className="pl-0 hover:pl-0">
            <Link
              href="/#projects"
              className="flex items-center gap-2 text-muted-foreground hover:text-foreground"
            >
              <ArrowLeft className="h-4 w-4" />
              {language === "ko" ? "프로젝트 목록" : "Back to Projects"}
            </Link>
          </Button>
        </div>
      )}

      <div className={isBackoffice ? "grid grid-cols-1 gap-5" : "grid gap-8"}>
        {/* 프로젝트 정보 */}
        <div className={isBackoffice ? "space-y-3" : "space-y-6"}>
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-1">
              <Badge
                variant={
                  project.type === "회사 프로젝트" ||
                  project.type === "Company Project"
                    ? "default"
                    : "secondary"
                }
                className={
                  isBackoffice && !showBackButton ? "absolute top-3" : "mb-2"
                }
              >
                {project.type}
              </Badge>
              <h1 className="text-2xl text-balance font-bold tracking-tight md:text-4xl">
                {project.title}
              </h1>
            </div>
            <div className="flex gap-2">
              {project.github && project.github !== "#" && (
                <Button asChild variant="outline" size="icon">
                  <Link
                    href={project.github}
                    target="_blank"
                    aria-label="GitHub"
                    rel="noopener noreferrer"
                  >
                    <Github className="h-5 w-5" />
                  </Link>
                </Button>
              )}
              {project.link && project.link !== "#" && (
                <Button asChild variant="outline" size="icon">
                  <Link
                    href={project.link}
                    target="_blank"
                    aria-label="Live demo"
                    rel="noopener noreferrer"
                  >
                    <ExternalLink className="h-5 w-5" />
                  </Link>
                </Button>
              )}
            </div>
          </div>
          <p className="text-md text-muted-foreground">
            {renderTextWithLinks(project.description)}
          </p>
        </div>

        {/* 프로젝트 화면 */}
        {project.gallery && project.gallery.length > 0 ? (
          project.gallery.length > 1 ? (
            <div
              className="flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain pb-3 [scrollbar-color:hsl(var(--primary))_transparent] [scrollbar-width:thin]"
              aria-label={`${project.title} screenshots`}
            >
              {project.gallery.map((image, index) => (
                <figure
                  key={image.src}
                  className="flex w-[88%] flex-none snap-center flex-col overflow-hidden rounded-sm border border-foreground/10 bg-muted/30 sm:w-[82%]"
                >
                  <div className="flex h-[clamp(20rem,55vw,32rem)] items-center justify-center bg-black/[0.03] p-2">
                    <Image
                      src={image.src}
                      alt={image.alt}
                      width={image.width}
                      height={image.height}
                      className="max-h-full w-auto max-w-full object-contain"
                      priority={index === 0}
                    />
                  </div>
                  <figcaption className="flex min-h-14 items-center justify-between gap-4 border-t border-foreground/10 px-4 py-3 text-sm text-muted-foreground">
                    <span>{image.caption}</span>
                    <span className="shrink-0 tabular-nums">
                      {String(index + 1).padStart(2, "0")} /{" "}
                      {String(project.gallery?.length ?? 0).padStart(2, "0")}
                    </span>
                  </figcaption>
                </figure>
              ))}
            </div>
          ) : (
            <div>
              {project.gallery.map((image, index) => (
                <figure
                  key={image.src}
                  className="overflow-hidden rounded-sm border border-foreground/10 bg-muted/30"
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    width={image.width}
                    height={image.height}
                    className="h-auto w-full"
                    priority={index === 0}
                  />
                  {image.caption && (
                    <figcaption className="border-t border-foreground/10 px-4 py-3 text-sm text-muted-foreground">
                      {image.caption}
                    </figcaption>
                  )}
                </figure>
              ))}
            </div>
          )
        ) : isBackoffice ? (
          <BackofficeDemo />
        ) : project.imageUrl ? (
          <div className="aspect-video w-full overflow-hidden rounded-sm border border-foreground/10 bg-muted/50 flex items-center justify-center relative">
            <Image
              src={project.imageUrl}
              alt={project.title}
              fill
              className="object-cover"
              priority
            />
          </div>
        ) : null}

        {/* 프로젝트 메타데이터 */}
        <div className="space-y-4 border-y border-foreground/10 py-5">
          {(project.company || project.period || project.contribution) && (
            <div className="flex flex-wrap items-center gap-2">
              {project.company && (
                <Badge
                  variant="secondary"
                  className="max-w-full whitespace-normal break-words h-auto p-0 mr-5 gap-2 bg-transparent hover:bg-transparent inline-flex items-center"
                >
                  <span className="text-[11px] font-medium text-muted-foreground">
                    {content.company}
                  </span>
                  <span className="text-sm font-semibold text-foreground">
                    {project.company}
                  </span>
                </Badge>
              )}
              {project.period && (
                <Badge
                  variant="secondary"
                  className="max-w-full whitespace-normal break-words h-auto p-0 mr-5 gap-2 bg-transparent hover:bg-transparent inline-flex items-center"
                >
                  <span className="text-[11px] font-medium text-muted-foreground">
                    {content.period}
                  </span>
                  <span className="text-sm font-semibold text-foreground">
                    {project.period}
                  </span>
                </Badge>
              )}
              {project.contribution && (
                <Badge
                  variant="secondary"
                  className="max-w-full whitespace-normal break-words h-auto p-0 mr-5 gap-2 bg-transparent hover:bg-transparent inline-flex items-center"
                >
                  <span className="text-[11px] font-medium text-muted-foreground">
                    {content.contribution}
                  </span>
                  <span className="text-sm font-semibold text-foreground">
                    {project.contribution}
                  </span>
                </Badge>
              )}
            </div>
          )}

          {project.tags.length > 0 && (
            <div className="flex flex-wrap items-center gap-2">
              <span className="mr-1 text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                {content.technologies}
              </span>
              {(project.details?.stack ?? project.tags).map((tech) => (
                <Badge key={tech} variant="outline" className="font-normal">
                  {tech}
                </Badge>
              ))}
            </div>
          )}
        </div>

        {/* 메인 컨텐츠 */}
        {studies.map((study) => {
          const sections = [
            {
              title: sectionLabels.problem,
              items: Array.isArray(study.problem)
                ? study.problem
                : [study.problem],
            },
            { title: sectionLabels.process, items: study.solution },
            { title: sectionLabels.result, items: study.achievements },
          ];
          return (
            <div key={study.title} className="divide-y divide-foreground/10">
              {studies.length > 1 && (
                <h2 className="pb-4 text-2xl font-bold">{study.title}</h2>
              )}
              {sections.map(
                (section, i) =>
                  section.items.length > 0 && (
                    <section
                      key={section.title}
                      className="grid gap-5 py-8 first:pt-2 md:grid-cols-[8rem_1fr] md:gap-10 md:py-10"
                    >
                      <div className="flex items-baseline gap-3">
                        <span className="text-xs font-semibold tabular-nums tracking-[0.16em] text-primary">
                          0{i + 1}
                        </span>
                        <SectionHeading className="text-xl font-semibold tracking-tight">
                          {section.title}
                        </SectionHeading>
                      </div>
                      <ul className="min-w-0 space-y-3 text-foreground [overflow-wrap:anywhere]">
                        {section.items.map((item, index) => (
                          <li
                            key={index}
                            className="grid grid-cols-[0.5rem_1fr] gap-3 leading-relaxed"
                          >
                            <span
                              className="mt-[0.65rem] h-1.5 w-1.5 rounded-full bg-primary/70"
                              aria-hidden="true"
                            />
                            <span>{renderTextWithLinks(item)}</span>
                          </li>
                        ))}
                      </ul>
                    </section>
                  )
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

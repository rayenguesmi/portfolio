import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Link } from "react-router-dom";
import {
  Calendar,
  MapPin,
  Building2,
  CheckCircle2,
  Github,
  ExternalLink,
  LucideIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/context/LanguageContext";

// Define the interface based on usage in ProjectsSection
export interface Project {
  slug: string;
  title: string;
  company: string;
  period: string;
  location: string;
  description: string;
  icon: LucideIcon;
  category: string;
  technologies: string[];
  highlights: string[];
  status: string;
  role?: string;
  problem?: string;
  solution?: string;
  architecture?: string;
  challenges?: string[];
  results?: string[];
  features?: string[];
  images?: string[];
  videoUrl?: string; // Optional demo video path (relative to public/)
  githubUrl?: string;
  extraRepos?: { label: string; url: string }[];
  liveUrl?: string;
  demoUrl?: string;
}

interface ProjectDetailsModalProps {
  project: Project | null;
  isOpen: boolean;
  onClose: () => void;
}

const ProjectDetailsModal = ({ project, isOpen, onClose }: ProjectDetailsModalProps) => {
  const { lang, t } = useLanguage();
  if (!project) return null;

  // Determine what media to show:
  // 1. If videoUrl is set → show video player
  // 2. If real images → show image carousel
  // 3. Otherwise → skip media section (no placeholder)
  const hasVideo = !!project.videoUrl;
  const hasRealImages = project.images && project.images.length > 0;

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-4xl h-[90vh] flex flex-col p-0 gap-0 overflow-hidden">
        <DialogHeader className="p-6 pb-2 shrink-0">
          <div className="flex items-start justify-between gap-4">
            <div>
              <DialogTitle className="text-2xl font-bold flex items-center gap-2">
                <project.icon className="h-6 w-6 text-primary" />
                {project.title}
              </DialogTitle>
              <DialogDescription className="mt-2 text-base">{project.category}</DialogDescription>
            </div>
            <Badge
              variant={project.status === "Completed" ? "default" : "secondary"}
              className="shrink-0"
            >
              {project.status === "Completed" ? t("modal.completed") : project.status}
            </Badge>
          </div>
        </DialogHeader>

        <ScrollArea className="flex-1 p-6 pt-0">
          <div className="space-y-8">
            {/* Video Player */}
            {hasVideo && (
              <div className="w-full">
                <h3 className="text-lg font-semibold mb-3">{t("modal.demo")}</h3>
                <AspectRatio ratio={16 / 9} className="bg-muted rounded-lg overflow-hidden border">
                  <video
                    src={project.videoUrl}
                    controls
                    muted
                    playsInline
                    preload="metadata"
                    style={{
                      maxWidth: "100%",
                      height: "100%",
                      width: "100%",
                      objectFit: "contain",
                    }}
                  />
                </AspectRatio>
              </div>
            )}

            {/* Image Carousel (only when real images exist and no video) */}
            {!hasVideo && hasRealImages && (
              <div className="w-full px-12">
                <Carousel className="w-full max-w-2xl mx-auto">
                  <CarouselContent>
                    {project.images!.map((img, index) => (
                      <CarouselItem key={index}>
                        <div className="p-1">
                          <AspectRatio
                            ratio={16 / 9}
                            className="bg-muted rounded-lg overflow-hidden border"
                          >
                            <img
                              src={img}
                              alt={`${project.title} screenshot ${index + 1}`}
                              className="object-cover w-full h-full"
                            />
                          </AspectRatio>
                        </div>
                      </CarouselItem>
                    ))}
                  </CarouselContent>
                  <CarouselPrevious />
                  <CarouselNext />
                </Carousel>
              </div>
            )}

            {/* Project Details */}
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold mb-3">{t("modal.about")}</h3>
                  <p className="text-muted-foreground leading-relaxed">{project.description}</p>
                </div>

                <div className="flex flex-col gap-3">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Building2 className="h-4 w-4 text-primary" />
                    <span className="font-medium text-foreground">{project.company}</span>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Calendar className="h-4 w-4 text-primary" />
                    <span>{project.period}</span>
                  </div>
                  {project.location && (
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <MapPin className="h-4 w-4 text-primary" />
                      <span>{project.location}</span>
                    </div>
                  )}
                  <div className="flex flex-wrap gap-2 pt-2">
                    {project.slug && (
                      <Button size="sm" className="gap-2" asChild onClick={() => onClose()}>
                        <Link to={`/projects/${project.slug}`}>
                          <ExternalLink className="h-4 w-4" />
                          {lang === "fr" ? "Étude de cas complète" : "Full Case Study"}
                        </Link>
                      </Button>
                    )}
                    {project.githubUrl && (
                      <Button
                        variant="outline"
                        size="sm"
                        className="gap-2"
                        onClick={() =>
                          window.open(project.githubUrl, "_blank", "noopener,noreferrer")
                        }
                      >
                        <Github className="h-4 w-4" />
                        {t("modal.viewSource")}
                      </Button>
                    )}
                    {project.extraRepos?.map((repo) => (
                      <Button
                        key={repo.url}
                        variant="outline"
                        size="sm"
                        className="gap-2"
                        onClick={() => window.open(repo.url, "_blank", "noopener,noreferrer")}
                      >
                        <Github className="h-4 w-4" />
                        {repo.label}
                      </Button>
                    ))}
                    {project.liveUrl && (
                      <Button
                        variant="outline"
                        size="sm"
                        className="gap-2"
                        onClick={() =>
                          window.open(project.liveUrl, "_blank", "noopener,noreferrer")
                        }
                      >
                        <ExternalLink className="h-4 w-4" />
                        {t("modal.liveDemo")}
                      </Button>
                    )}
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold mb-3">{t("modal.highlights")}</h3>
                  <ul className="space-y-2">
                    {project.highlights.map((highlight, index) => (
                      <li key={index} className="flex items-start gap-2 text-muted-foreground">
                        <CheckCircle2 className="h-4 w-4 text-primary mt-1 shrink-0" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="text-lg font-semibold mb-3">{t("modal.technologies")}</h3>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, index) => (
                      <Badge key={index} variant="outline">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
};

export default ProjectDetailsModal;

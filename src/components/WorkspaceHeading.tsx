import { useLocale } from "@/lib/locale";
import studyImage from "@/assets/learning-background.jpg";
import { BookOpen } from "lucide-react";

export function WorkspaceHeading({ title, subtitle }: { title: string; subtitle: string }) {
 const { t: tr, dateLocale } = useLocale();
  return <section className="workspace-heading relative mb-8 overflow-hidden border-b border-border py-8 md:py-10">
    <img src={studyImage} width={1376} height={768} alt="" className="absolute inset-0 h-full w-full object-cover object-right" />
    <div className="workspace-heading-shade absolute inset-0" />
    <div className="relative max-w-lg pr-6">
      <span className="mb-4 flex items-center gap-2 text-xs font-bold text-cyan"><BookOpen className="h-4 w-4" />{tr(" VEXON · Bilim sari")}</span>
      <h1 className="text-2xl font-bold md:text-3xl">{tr(title)}</h1>
      <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground">{tr(subtitle)}</p>
    </div>
  </section>;
}
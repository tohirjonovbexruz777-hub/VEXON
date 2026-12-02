import { useLocale } from "@/lib/locale";
import { lazy, Suspense, useEffect, useState } from "react";
import { Pause, Play } from "lucide-react";
import { Button } from "@/components/ui/button";

/**
 * Lightweight CSS-3D knowledge sphere. Chosen over WebGL so the hero loads
 * instantly on low-end school devices; pointer parallax via CSS variables,
 * paused automatically under prefers-reduced-motion.
 */
const KnowledgeScene = lazy(() => import('./KnowledgeScene'));

export function HeroSphere() {
 const { t: tr, dateLocale } = useLocale();
  const [mounted, setMounted] = useState(false);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="knowledge-scene relative h-full min-h-72 w-full" role="img" aria-label={tr("Aylanadigan uch o‘lchamli bilim DNKsi")}>
      {tr(mounted && <Suspense fallback={<div className="grid h-full place-items-center text-muted-foreground" role="status">{tr("3D yuklanmoqda…")}</div>}><KnowledgeScene paused={paused} /></Suspense>)}
      <Button variant="outline" size="icon" className="absolute bottom-3 right-3" aria-label={tr(paused ? 'Animatsiyani davom ettirish' : 'Animatsiyani to‘xtatish')} title={tr(paused ? 'Davom ettirish' : 'To‘xtatish')} onClick={() => setPaused(!paused)}>{tr(paused ? <Play /> : <Pause />)}</Button>
    </div>
  );
}

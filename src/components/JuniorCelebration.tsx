import { useEffect, useState } from "react";
import { Star } from "lucide-react";
import owl from "@/assets/junior-owl.png";
import { useLocale } from "@/lib/locale";

export function JuniorCelebration({ celebration }: { celebration: number }) {
  const { locale } = useLocale();
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    if (!celebration) { setVisible(false); return; }
    setVisible(true);
    const timer = setTimeout(() => setVisible(false), 3200);
    return () => clearTimeout(timer);
  }, [celebration]);
  const text = locale === "ru" ? "Молодец! Верно!" : locale === "en" ? "Great job! Correct!" : "Barakalla! To‘g‘ri!";
  return <div className="junior-stage" data-celebrating={visible}>
    <div className="junior-praise" role="status" aria-live="polite">{visible ? text : ""}</div>
    <div key={celebration} className={visible ? "junior-character junior-cheer" : "junior-character"}>
      <img src={owl} width={816} height={816} alt="" className="h-full w-full object-contain" />
      {visible && <div aria-hidden className="junior-stars"><Star /><Star /><Star /></div>}
    </div>
  </div>;
}
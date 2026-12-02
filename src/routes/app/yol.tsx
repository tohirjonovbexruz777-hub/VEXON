import { createFileRoute, Link } from '@tanstack/react-router';
import { Check, Lock, ArrowRight, BookOpen } from 'lucide-react';
import { PageTitle } from '@/components/app-ui';
import { lessons, pathStages } from '@/data/content';
import { isUnlocked, useStore } from '@/lib/store';
import { pageHead } from '@/lib/page-head';
import { useLocale } from '@/lib/locale';
export const Route = createFileRoute('/app/yol')({head:()=>pageHead('O‘quv yo‘lim','VEXON — shaxsiy darslar va bosqichlar.'),component:Page});
function Page(){const {t}=useLocale();const completed=useStore(s=>s.completed);return <div><PageTitle title={t('O‘quv yo‘lim')} />{pathStages.map((stage,index)=><section key={stage.name} className="border-b py-6"><h2 className="mb-5 flex items-center gap-3 text-xl font-bold"><span className="text-cyan">0{index+1}</span>{t(stage.name)}<span className="ml-auto text-sm text-muted-foreground">{stage.lessons.filter(id=>completed.includes(id)).length}/{stage.lessons.length}</span></h2><div className="grid gap-3 sm:grid-cols-2">{stage.lessons.flatMap(id=>{const l=lessons.find(l=>l.id===id);if(!l)return [];const open=isUnlocked(id,completed);return <Link key={id} to="/dars/$id" params={{id}} className="panel flex items-center gap-4 p-5"><span className="text-cyan">{completed.includes(id)?<Check/>:open?<BookOpen/>:<Lock/>}</span><span className="min-w-0 flex-1"><span className="block font-bold">{t(l.title)}</span><span className="mt-1 block text-xs text-muted-foreground">{l.minutes} {t('daq')} · {t(l.kind)}</span></span><ArrowRight className="h-4 w-4 shrink-0"/></Link>})}</div></section>)}</div>}

import {createFileRoute} from '@tanstack/react-router';
import {Check,Lock} from 'lucide-react';
import {PageTitle} from '@/components/app-ui';
import {achievements,useStore} from '@/lib/store';
import {pageHead} from '@/lib/page-head';
import {useLocale} from '@/lib/locale';
export const Route=createFileRoute('/app/yutuqlar')({head:()=>pageHead('Yutuqlar','VEXON — o‘quv yutuqlaringiz.'),component:Page});
function Page(){const {t}=useLocale();const s=useStore(s=>s);return <div><PageTitle title={t('Yutuqlar')}/><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{achievements(s).map(a=><article key={a.id} className={`panel p-6 ${a.done?'border-success/40':'opacity-60'}`}><div className="flex items-center justify-between"><span className="text-4xl">{a.icon}</span>{a.done?<Check className="text-success"/>:<Lock className="h-4 w-4 text-muted-foreground"/>}</div><h2 className="mt-5 font-sans text-lg font-bold">{t(a.title)}</h2><p className="mt-2 text-sm text-muted-foreground">{t(a.desc)}</p></article>)}</div></div>}

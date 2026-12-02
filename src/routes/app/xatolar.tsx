import {createFileRoute} from '@tanstack/react-router';
import {useState} from 'react';
import {Check} from 'lucide-react';
import {PageTitle,Empty} from '@/components/app-ui';
import {Button} from '@/components/ui/button';
import {QuizRunner} from '@/components/QuizRunner';
import {qById,type Question} from '@/data/content';
import {useStore,correctText,setMistake} from '@/lib/store';
import {pageHead} from '@/lib/page-head';
import {useLocale} from '@/lib/locale';
export const Route=createFileRoute('/app/xatolar')({head:()=>pageHead('Xatolar detektivi','VEXON — xatolarni tushunish va qayta mashq qilish.'),component:Page});
function Page(){const {t}=useLocale();const mistakes=useStore(s=>s.mistakes);const [practice,setPractice]=useState<{id:string;q:Question}|null>(null);if(practice)return <div><Button variant="outline" className="mb-5" onClick={()=>setPractice(null)}>{t('Orqaga')}</Button><QuizRunner key={`${practice.id}-${practice.q.id}`} questions={[practice.q]} source="review" onDone={r=>{if(r.correct===r.total)setMistake(practice.id,'corrected')}}/></div>;return <div><PageTitle title={t('Xatolar detektivi')}/>{!mistakes.length&&<Empty>{t('Hozircha xatolar yo‘q.')}</Empty>}<div className="space-y-4">{mistakes.flatMap(m=>{const q=qById(m.qid);if(!q)return [];return <article key={m.id} className="panel p-6"><div className="flex items-start justify-between gap-3"><h2 className="font-sans text-lg font-bold">{t(q.q)}</h2>{m.status==='corrected'&&<Check className="shrink-0 text-success"/>}</div><p className="mt-3 text-sm text-muted-foreground">{t('Sizning javobingiz:')} {t(m.given)}</p><p className="mt-1 text-sm text-success">{t('To‘g‘ri javob:')} {t(correctText(q))}</p><h3 className="mt-4 font-sans text-sm font-bold">{t('Nima uchun xato?')}</h3><p className="mt-2 text-sm leading-relaxed text-muted-foreground">{t(q.why)}</p><div className="mt-5 flex flex-wrap gap-2"><Button variant="outline" onClick={()=>setPractice({id:m.id,q})}>{t('Qayta urinib ko‘r')}</Button><Button onClick={()=>setPractice({id:m.id,q:qById(q.similar??'')??q})}>{t('O‘xshash masala')}</Button><Button variant="ghost" disabled={m.status!=='new'} onClick={()=>setMistake(m.id,'reviewed')}>{t('Tushundim')}</Button></div></article>})}</div></div>}

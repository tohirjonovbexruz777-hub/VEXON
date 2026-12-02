import {createFileRoute} from '@tanstack/react-router';
import {useState} from 'react';
import {Bookmark,Check} from 'lucide-react';
import {PageTitle} from '@/components/app-ui';
import {Button} from '@/components/ui/button';
import {QuizRunner} from '@/components/QuizRunner';
import {vocab,questions} from '@/data/content';
import {useStore,setState,logEvent} from '@/lib/store';
import {pageHead} from '@/lib/page-head';
import {useLocale} from '@/lib/locale';
export const Route=createFileRoute('/app/lugat')({head:()=>pageHead('Lug‘at','VEXON — inglizcha so‘zlar va mashqlar.'),component:Page});
function Page(){const {t}=useLocale();const saved=useStore(s=>s.savedWords);const [onlySaved,setOnlySaved]=useState(false);const [practice,setPractice]=useState(false);if(practice)return <div><Button variant="outline" className="mb-5" onClick={()=>setPractice(false)}>{t('Orqaga')}</Button><QuizRunner questions={questions.filter(q=>q.topic==='lugat')} source="vocab" onDone={()=>logEvent('vocab',15)}/></div>;return <div><PageTitle title={t('Lug‘at')} right={<Button onClick={()=>setPractice(true)}>{t('Mashq')}</Button>}/><div className="mb-6 flex gap-2"><Button variant={!onlySaved?'secondary':'outline'} aria-pressed={!onlySaved} onClick={()=>setOnlySaved(false)}>{t('Barcha so‘zlar')}</Button><Button variant={onlySaved?'secondary':'outline'} aria-pressed={onlySaved} onClick={()=>setOnlySaved(true)}>{t('Saqlangan so‘zlar')} ({saved.length})</Button></div><div className="grid gap-4 sm:grid-cols-2">{vocab.filter(v=>!onlySaved||saved.includes(v.en)).map(v=><article key={v.en} className="panel p-6"><div className="flex justify-between"><h2 className="font-sans text-2xl font-bold text-cyan">{v.en}</h2><Button size="icon" variant="ghost" aria-label={`${t('Saqlash')}: ${v.en}`} aria-pressed={saved.includes(v.en)} onClick={()=>setState(s=>({...s,savedWords:s.savedWords.includes(v.en)?s.savedWords.filter(w=>w!==v.en):[...s.savedWords,v.en]}))}>{saved.includes(v.en)?<Check/>:<Bookmark/>}</Button></div><p className="mt-2 font-semibold">{t(v.uz)}</p><p className="mt-4 text-sm text-muted-foreground">{v.ex}</p></article>)}</div></div>}

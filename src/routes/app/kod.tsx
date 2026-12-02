import {createFileRoute} from '@tanstack/react-router';
import {useState} from 'react';
import {Code2,Play} from 'lucide-react';
import {PageTitle} from '@/components/app-ui';
import {Button} from '@/components/ui/button';
import {QuizRunner} from '@/components/QuizRunner';
import {questions} from '@/data/content';
import {logEvent} from '@/lib/store';
import {pageHead} from '@/lib/page-head';
import {useLocale} from '@/lib/locale';
export const Route=createFileRoute('/app/kod')({head:()=>pageHead('Kod maydoni','VEXON — HTML, CSS va kod mashqlari.'),component:Page});
const sample='<h1>VEXON</h1>\n<p>Bilim. Texnologiya. Kelajak.</p>\n<style>body { font-family: system-ui; padding: 24px; } h1 { color: royalblue; }</style>';
function Page(){const {t}=useLocale();const [code,setCode]=useState(sample);const [output,setOutput]=useState(sample);const [practice,setPractice]=useState(false);if(practice)return <div><Button variant="outline" className="mb-5" onClick={()=>setPractice(false)}>{t('Orqaga')}</Button><QuizRunner questions={questions.filter(q=>q.topic==='dasturlash-asos')} source="code" onDone={()=>logEvent('code',20)}/></div>;return <div><PageTitle title={t('Kod maydoni')} right={<Button variant="outline" onClick={()=>setPractice(true)}><Code2/>{t('Kod savollari')}</Button>}/><div className="grid gap-6 lg:grid-cols-2"><section><label htmlFor="code-editor" className="font-semibold">HTML / CSS</label><textarea id="code-editor" spellCheck={false} className="field mt-3 min-h-80 resize-y font-mono text-sm" value={code} onChange={e=>setCode(e.target.value)} maxLength={20000}/><Button className="mt-3" onClick={()=>setOutput(code)}><Play/>{t('Natijani ko‘rish')}</Button></section><section><h2 className="font-sans font-semibold">{t('Natija')}</h2><iframe title={t('Natija')} sandbox="" referrerPolicy="no-referrer" className="mt-3 h-80 w-full rounded-lg border bg-surface" srcDoc={`<!doctype html><meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; img-src data:"><meta name="viewport" content="width=device-width,initial-scale=1">${output}`}/></section></div></div>}

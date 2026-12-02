import {createFileRoute,Link} from '@tanstack/react-router';
import {PageTitle,Bar} from '@/components/app-ui';
import {topics,subjectName} from '@/data/content';
import {useStore,topicStats,mastery} from '@/lib/store';
import {pageHead} from '@/lib/page-head';
import {useLocale} from '@/lib/locale';
export const Route=createFileRoute('/app/xarita')({head:()=>pageHead('Bilim xaritasi','VEXON — mashq natijalaridan bilim xaritasi.'),component:Page});
function Page(){const {t}=useLocale();const s=useStore(s=>s);const stats=topicStats(s);return <div><PageTitle title={t('Bilim xaritasi')} sub={t('Taxminiy o‘zlashtirish — mashq natijalariga asoslangan, qobiliyat o‘lchovi emas.')} /><div className="grid gap-4 sm:grid-cols-2">{topics.map(topic=><Link key={topic.id} to="/app/testlar" search={{topic:topic.id}} className="panel p-5"><p className="mb-3 text-xs text-cyan">{t(subjectName(topic.subject))}</p><Bar label={t(topic.name)} value={mastery(stats[topic.id])??0}/><p className="mt-3 text-xs text-muted-foreground">{stats[topic.id]?`${stats[topic.id]?.ok}/${stats[topic.id]?.total}`:t('Hali mashq qilinmagan')}</p></Link>)}</div></div>}

import { useEffect, useRef } from 'react';
import { Link } from '@/lib/router';
import { useRoute } from '@/lib/navigation';
import { useSeo } from '@/lib/seo';
import { Header, Footer } from '@/components/Chrome';
import { PageHero } from '@/components/ui';
import { HomePage } from '@/pages/Home';
import { ContactPage } from '@/pages/Contact';
import { ServicesOverview, ServicePage, SubServicePage } from '@/pages/Services';
import { ProcessPage, AboutPage } from '@/pages/Company';
import { LegalPage } from '@/pages/Legal';
import { WorkPage } from '@/pages/Work';
import { GuidesPage } from '@/pages/Guides';
import { SERVICES, SUB_PAGES, SUB_ALIASES, SHOW_WORK, COMPANY, UI } from '@/lib/content';
import { getPageMeta } from '@/lib/page-meta';

function NotFound() {
 return <><PageHero eyebrow={COMPANY.notFound.eyebrow} title={COMPANY.notFound.title} intro={COMPANY.notFound.intro} crumbs={[{label:UI.home,to:'/'},{label:COMPANY.notFound.title}]} /><div className="wrap py-16"><Link to="/" className="btn btn-primary">{COMPANY.notFound.back}<span aria-hidden="true">→</span></Link></div></>;
}
export default function App({path: serverPath}: {path?:string}) {
 const current=useRoute(); const path=SUB_ALIASES[serverPath || current] || serverPath || current;
 const previousPath = useRef(path);
 const service=SERVICES.find(s=>`/services/${s.slug}`===path);
 const sub=SUB_PAGES.find(s=>s.path===path);
 const pages: Record<string,React.ReactNode>={'/':<HomePage/>,'/services':<ServicesOverview/>,'/process':<ProcessPage/>,'/about':<AboutPage/>,'/contact':<ContactPage/>,'/guides':<GuidesPage/>,'/privacy':<LegalPage kind="privacy"/>,'/terms':<LegalPage kind="terms"/>};
 if (SHOW_WORK) pages['/work'] = <WorkPage/>;
 const page=sub ? <SubServicePage path={path}/> : service ? <ServicePage slug={service.slug}/> : pages[path] || <NotFound/>;
 useSeo(getPageMeta(path));
 useEffect(()=>{
  if(SUB_ALIASES[current]) window.history.replaceState({},'',path);
  document.documentElement.dataset.appReady = 'true';
  if (previousPath.current !== path) {
    window.scrollTo({top:0,behavior:'instant' as ScrollBehavior});
    // Move focus on SPA navigation, never steal focus on initial page load.
    document.getElementById('main')?.focus({preventScroll:true});
    previousPath.current = path;
  }
 },[path,current]);
 return <div className="flex min-h-screen flex-col bg-bg font-sans text-fg antialiased selection:bg-accent-text/30"><Header/><main key={path} id="main" tabIndex={-1} className="flex-1">{page}</main><Footer/></div>;
}

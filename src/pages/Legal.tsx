import { PageHero } from '@/components/ui';
import { Link } from '@/lib/router';
import { LEGAL, COMPANY, UI } from '@/lib/content';
export function LegalPage({kind}: {kind:'privacy'|'terms'}) {
 const doc=LEGAL[kind], title=COMPANY.legal[kind];
 return <><PageHero eyebrow={UI.legal} title={title} intro={`${COMPANY.legal.updated}: ${doc.updated}. ${COMPANY.legal.notice}`} crumbs={[{label:UI.home,to:'/'},{label:title}]} /><section className="wrap section"><div className="max-w-3xl space-y-10">{doc.blocks.map(b=><section key={b.heading}><h2 className="text-2xl">{b.heading}</h2><p className="mt-4 leading-relaxed text-muted">{b.body}</p></section>)}<p>{COMPANY.legal.questions} <Link to="/contact" className="text-accent-text underline">{UI.contact.toLowerCase()} form</Link>.</p></div></section></>;
}

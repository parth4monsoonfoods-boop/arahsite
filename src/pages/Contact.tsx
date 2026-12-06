import { useState } from 'react';
import { PageHero, Eyebrow } from '@/components/ui';
import { PromisesRow, FaqList } from '@/components/sections';
import { Link } from '@/lib/router';
import { subscribe, submitContact } from '@/lib/data';
import { SERVICES, FAQ_HOME, CONTACT, UI, FORMS } from '@/lib/content';
const field = 'w-full rounded-xl border border-line/20 bg-bg px-4 py-3 text-fg placeholder:text-muted';
type Status = 'idle'|'busy'|'done'|'error';

function Newsletter() {
 const [status,setStatus]=useState<Status>('idle'); const c=FORMS.newsletter;
 return <section className="mt-16 rounded-3xl border border-line/10 bg-surface p-6 sm:p-10"><Eyebrow>{c.label}</Eyebrow><h2 className="mt-4 text-3xl">{c.title}</h2><p className="mt-4 text-muted">{c.intro}</p>
  {status==='done' ? <p role="status" className="mt-6 text-accent-text">{c.success}</p> : <form className="mt-6 max-w-xl" onSubmit={async e=>{e.preventDefault();if(status==='busy')return;const form=e.currentTarget;const data=new FormData(form);if(data.get('website')){setStatus('done');return;}setStatus('busy');try{await subscribe(String(data.get('email')).trim());setStatus('done');form.reset();}catch{setStatus('error');}}}>
   <input className="hidden" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
   <label htmlFor="newsletter-email" className="mb-2 block font-medium">{FORMS.contact.email}</label><div className="flex flex-col gap-3 sm:flex-row"><input className={field} type="email" id="newsletter-email" name="email" required maxLength={254} autoComplete="email" placeholder={FORMS.contact.emailPlaceholder} /><button disabled={status==='busy'} className="btn btn-primary shrink-0" type="submit">{status==='busy'?c.busy:c.button}<span aria-hidden="true">→</span></button></div>
   <p className="mt-3 text-sm text-muted">{c.consent} <Link to="/privacy" className="underline">{FORMS.contact.privacyLink}</Link></p>{status==='error'&&<p role="alert" className="mt-4 text-fg">{c.error}</p>}
  </form>}
 </section>;
}
function ContactForm() {
 const [status,setStatus]=useState<Status>('idle');const c=FORMS.contact;
 if(status==='done')return <div role="status" className="rounded-3xl border border-line/10 bg-surface p-8"><h2 className="text-3xl">{c.success}</h2><p className="mt-4 text-muted">{c.successBody}</p><button onClick={()=>setStatus('idle')} className="mt-8 text-accent-text underline">{c.another}</button></div>;
 return <form className="space-y-5 rounded-3xl border border-line/10 bg-surface p-6 sm:p-8" onSubmit={async e=>{e.preventDefault();if(status==='busy')return;const form=e.currentTarget;const data=new FormData(form);if(data.get('website')){setStatus('done');form.reset();return;}setStatus('busy');try{await submitContact({name:String(data.get('name')).trim(),email:String(data.get('email')).trim(),service:String(data.get('service')||''),budget:String(data.get('budget')||''),message:String(data.get('message')).trim()});setStatus('done');form.reset();}catch{setStatus('error');}}}>
  <input className="hidden" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
  <div className="grid gap-5 sm:grid-cols-2"><div><label className="mb-2 block" htmlFor="c-name">{c.name} *</label><input className={field} name="name" id="c-name" autoComplete="name" required minLength={2} maxLength={100} placeholder={c.namePlaceholder}/></div><div><label className="mb-2 block" htmlFor="c-email">{c.email} *</label><input className={field} name="email" id="c-email" autoComplete="email" type="email" required maxLength={254} placeholder={c.emailPlaceholder}/></div></div>
  <div><label className="mb-2 block" htmlFor="c-service">{c.service}</label><select className={field} name="service" id="c-service" defaultValue=""><option value="" disabled>{c.chooseService}</option>{SERVICES.map(s=><option key={s.slug}>{s.title}</option>)}<option>{c.unsure}</option></select></div>
  <div><label className="mb-2 block" htmlFor="c-budget">{c.budget}</label><select className={field} name="budget" id="c-budget" defaultValue=""><option value="" disabled>{c.chooseBudget}</option>{c.budgets.map(b=><option key={b}>{b}</option>)}</select></div>
  <div><label className="mb-2 block" htmlFor="c-message">{c.brief} *</label><textarea className={field} name="message" id="c-message" rows={5} required minLength={10} maxLength={2000} placeholder={c.briefPlaceholder}/></div>
  {status==='error'&&<p role="alert">{c.error}</p>}<button type="submit" disabled={status==='busy'} className="btn btn-primary w-full justify-center">{status==='busy'?c.busy:c.send}<span aria-hidden="true">→</span></button>
  <p className="text-sm text-muted">{c.privacy} <Link to="/privacy" className="underline">{c.privacyLink}</Link></p>
 </form>;
}
export function ContactPage() {
 return <><PageHero eyebrow={UI.contact} title={FORMS.contact.title} intro={FORMS.contact.intro} crumbs={[{label:UI.home,to:'/'},{label:UI.contact}]} /><section className="wrap section"><div className="grid items-start gap-10 lg:grid-cols-[1.1fr_.9fr]"><ContactForm /><div><p className="text-sm text-muted">{UI.whatsappPlaceholder}: {CONTACT.whatsapp}</p><div className="about-promises"><PromisesRow /></div></div></div><FaqList items={FAQ_HOME}/><Newsletter /></section></>;
}

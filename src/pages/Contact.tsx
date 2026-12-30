import { useState, type ChangeEvent, type FormEvent } from 'react';
import Head from '@/components/Head';
import PageTop from '@/components/site/PageTop';
import { SITE } from '@/data/content';
import { POLES_SITE, waUrl } from '@/data/site';

const VIDE = { name: '', email: '', whatsapp: '', company: '', service: '', message: '' };

async function envoyer(d: typeof VIDE) {
  const res = await fetch('/send-email', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      name: d.name, email: d.email, subject: d.service || 'Nouvelle demande via le site',
      message: [d.whatsapp && `WhatsApp: ${d.whatsapp}`, d.company && `Entreprise: ${d.company}`, d.service && `Besoin: ${d.service}`, d.message].filter(Boolean).join('\n'),
    }),
  });
  if (!res.ok) throw new Error(`Erreur ${res.status}`);
}

export default function Contact() {
  const [d, setD] = useState(VIDE);
  const [etat, setEtat] = useState<'repos' | 'envoi' | 'ok' | 'erreur'>('repos');
  const champ = (k: keyof typeof VIDE) => ({
    id: `c-${k}`, name: k, value: d[k],
    onChange: (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => setD({ ...d, [k]: e.target.value }),
  });
  const soumettre = async (e: FormEvent) => {
    e.preventDefault();
    if (etat === 'envoi') return;
    setEtat('envoi');
    try { await envoyer(d); setD(VIDE); setEtat('ok'); } catch { setEtat('erreur'); }
  };

  return (
    <>
      <Head title="Contact et devis gratuit à Dakar" description="Contactez Graphique & Motion à Dakar par WhatsApp, téléphone, email ou formulaire. Réponse sous 24 h, devis gratuit." />
      <PageTop lignes={['Parlons', 'de votre', 'projet.']} texte="Dites-nous ce que vous voulez faire. Nous répondons sous 24 h, avec un devis gratuit." fond="#06A0A2" encre="#0B2B2E">
        <div className="act"><a className="btn nuit" href={waUrl()} target="_blank" rel="noopener">Écrire sur WhatsApp</a><a className="lnk" href={`tel:${SITE.phone}`}>{SITE.phoneFormatted}</a></div>
      </PageTop>
      <section className="sec duo">
        <div>
          <h2 className="up">Ou laissez-nous un message</h2>
          <dl className="inf">
            <div><dt>Email</dt><dd><a href={`mailto:${SITE.email}`}>{SITE.email}</a></dd></div>
            <div><dt>Téléphone</dt><dd><a href={`tel:${SITE.phone}`}>{SITE.phoneFormatted}</a></dd></div>
            <div><dt>Adresse</dt><dd>{SITE.address}</dd></div>
          </dl>
        </div>
        {etat === 'ok' ? (
          <div className="merci" role="status"><h3>Message envoyé.</h3><p>Merci. Nous vous répondons sous 24 h.</p><button type="button" className="lnk" onClick={() => setEtat('repos')}>Envoyer un autre message</button></div>
        ) : (
          <form className="frm" onSubmit={soumettre}>
            <div><label htmlFor="c-name">Nom complet</label><input {...champ('name')} type="text" required autoComplete="name" /></div>
            <div><label htmlFor="c-email">Email</label><input {...champ('email')} type="email" required autoComplete="email" /></div>
            <div><label htmlFor="c-whatsapp">WhatsApp <small>(facultatif)</small></label><input {...champ('whatsapp')} type="tel" autoComplete="tel" /></div>
            <div><label htmlFor="c-company">Entreprise <small>(facultatif)</small></label><input {...champ('company')} type="text" autoComplete="organization" /></div>
            <div className="lg"><label htmlFor="c-service">De quoi avez-vous besoin ?</label>
              <select {...champ('service')}><option value="">Je ne sais pas encore</option>{POLES_SITE.map((p) => <option key={p.id}>{p.titre}</option>)}</select></div>
            <div className="lg"><label htmlFor="c-message">Votre projet</label><textarea {...champ('message')} required rows={5} /></div>
            {etat === 'erreur' && <p className="lg err" role="alert">Le message n’est pas parti. Réessayez, ou écrivez-nous sur WhatsApp au {SITE.phoneFormatted}.</p>}
            <button className="btn" type="submit" disabled={etat === 'envoi'}>{etat === 'envoi' ? 'Envoi en cours' : 'Envoyer le message'}</button>
          </form>
        )}
      </section>
    </>
  );
}

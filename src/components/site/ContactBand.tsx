import { SITE } from '@/data/content';
import { waUrl } from '@/data/site';

export default function ContactBand({ titre = 'Parlons de votre projet.', message }: { titre?: string; message?: string }) {
  return (
    <section id="contact">
      <h2 className="up">{titre}</h2>
      <div className="r">
        <a className="btn" href={waUrl(message)} target="_blank" rel="noopener">Écrire sur WhatsApp</a>
        <a className="lnk" href={`tel:${SITE.phone}`}>{SITE.phoneFormatted}</a>
        <a className="lnk" href={`mailto:${SITE.email}`}>{SITE.email}</a>
      </div>
    </section>
  );
}

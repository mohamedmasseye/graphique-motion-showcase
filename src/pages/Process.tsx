import type { CSSProperties } from 'react';
import Head from '@/components/Head';
import PageTop from '@/components/site/PageTop';
import ContactBand from '@/components/site/ContactBand';
import { PROCESS_STEPS } from '@/data/content';
import { WA_DEVIS, img } from '@/data/site';

const TONS = [['#EDF3F3', '#0B2B2E'], ['#0B2B2E', '#fff'], ['#007377', '#fff'], ['#E6E1D5', '#0B2B2E'], ['#8E3A29', '#fff'], ['#FF8500', '#0B2B2E']];

export default function Process() {
  return (
    <>
      <Head title="Notre méthode en 6 étapes" description="Comprendre, cadrer, créer, réaliser, livrer, suivre : la méthode de travail de Graphique & Motion pour chaque projet de communication à Dakar." />
      <PageTop lignes={['Vous savez', 'toujours', 'où on en est.']} texte="Six étapes, les mêmes pour chaque projet. Vous validez avant chaque version finale." fond="#045F61" image={img('ag_ouvert')} alt="Dépliant AgriUni ouvert">
        <a className="btn" href={WA_DEVIS} target="_blank" rel="noopener">Demander un devis</a>
      </PageTop>
      <ol className="pile">
        {PROCESS_STEPS.map((e, i) => (
          <li key={e.number} style={{ '--c': TONS[i][0], '--t': TONS[i][1] } as CSSProperties}><b>{i + 1}</b><div><h2>{e.title}</h2><p>{e.description}</p></div></li>
        ))}
      </ol>
      <ContactBand titre="On commence quand ?" />
    </>
  );
}

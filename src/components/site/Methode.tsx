import { ETAPES } from '@/data/site';

export default function Methode() {
  return (
    <section id="strip">
      <div className="hd"><h2 className="up">Un projet clair, du début à la fin.</h2><p>Vous savez ce qui est prévu, dans quel délai, et ce que vous allez recevoir.</p></div>
      <ol className="st">
        {ETAPES.map(([t, d], i) => (
          <li key={t} style={{ '--i': i } as React.CSSProperties}><b>{i + 1}</b><h3>{t}</h3><p>{d}</p></li>
        ))}
      </ol>
    </section>
  );
}

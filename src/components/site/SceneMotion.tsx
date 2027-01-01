/* Scène « Motion design » de l'ouverture : une seule forme devient bouton, site, téléphone puis logo.
   Tout est en CSS (src/styles/motion.css), sur une boucle de 6 s calée sur la durée d'une diapositive. */
import { img } from '@/data/site';

export default function SceneMotion() {
  return (
    <div className="m mo" role="img" aria-label="Animation : une forme devient un bouton, un site, un téléphone puis le logo Graphique & Motion">
      <div className="mo-s">
        <i className="mo-o o1" /><i className="mo-o o2" /><i className="mo-o o3" /><i className="mo-o o4" />
        <div className="mo-f">
          <svg className="c1" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15l12-7.5z" /></svg>
          <img className="c2" src={img('agriuni_pc')} alt="" />
          <img className="c3" src={img('video')} alt="" />
          <img className="c4" src={img('logo')} alt="" />
        </div>
        <div className="mo-c"><b /><b /><b /><b /><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 3l15 8.2-6.6 1.7L10 19.5z" /></svg></div>
      </div>
      <div className="mo-t"><i /><i /><i /><i /><i /><b /></div>
    </div>
  );
}

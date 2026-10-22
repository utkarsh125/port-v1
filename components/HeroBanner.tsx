import s from './HeroBanner.module.css';

export function HeroBanner() {
  return <div className={s.banner} aria-label="Build, Ship, Iterate">
    <span>Build</span><span className={s.star} aria-hidden="true">✦</span><span>Ship</span><span className={s.star} aria-hidden="true">✦</span><span>Iterate</span>
  </div>;
}

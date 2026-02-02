import { NavLink } from "react-router-dom";

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-inner hero-grid">
        <div>
          <h1>
            Bodrum & Milas’ta <span>Yarım Asırlık</span><br />
            Mühendislik Tecrübesi
          </h1>

          <p>
            1974’ten bu yana bölgenin yerel imar uygulamalarına hâkimiyetimizle,
            binlerce yapının güvenliğinde imzamız var.
          </p>

          <div className="hero-buttons">
            <NavLink to="/iletisim" className="primary">
              Bizimle İletişime Geçin
            </NavLink>
            <NavLink to="/projeler" className="secondary">
              Projelerimizi İnceleyin
            </NavLink>
          </div>
        </div>

        <div className="hero-stats">
          <div>
            <strong>50+</strong>
            <span>Yıl Tecrübe</span>
          </div>
          <div>
            <strong>2000+</strong>
            <span>Tamamlanmış Proje</span>
          </div>
          <div>
            <strong>Bodrum & Milas</strong>
            <span>Yerel Uzmanlık</span>
          </div>
        </div>
      </div>
    </section>
  );
}

import Hero from "../components/Hero";

function Home() {
  return (
    <>
      <Hero />

      <section className="section">
  <div className="container">
    <h2 className="section-title">Yerel Güven, Mühendislik Disiplini</h2>
    <p className="section-text">
      AK-KA Mühendislik, 1974’ten bu yana Bodrum ve Milas’ta yapı güvenliğini
      esas alan mühendislik çözümleri üretmektedir.
    </p>

    <div className="hero-stats" style={{ marginTop: "40px" }}>
      <div>
        <strong>Deprem Odaklı Tasarım</strong>
        <span>Güncel yönetmeliklere tam uyum</span>
      </div>
      <div>
        <strong>Yerel İmar Hakimiyeti</strong>
        <span>Bodrum & Milas uygulama tecrübesi</span>
      </div>
      <div>
        <strong>Şantiye Deneyimi</strong>
        <span>Proje + uygulama bütünlüğü</span>
      </div>
    </div>
  </div>
</section>

    </>
  );
}

export default Home;

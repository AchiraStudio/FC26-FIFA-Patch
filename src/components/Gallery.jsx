import './Gallery.css';

export default function Gallery() {
  return (
    <section className="gallery-cinematic" id="media">
      <div className="gallery-grid">
        <div className="gallery-item large">
          <img src="https://placehold.co/1200x600/020610/00f0ff?text=MATCHDAY+FOOTAGE" alt="Gameplay" />
          <div className="gallery-overlay">01 // MATCHDAY</div>
        </div>
        <div className="gallery-item">
          <img src="https://placehold.co/800x600/020610/ffcc00?text=KITS+UPDATE" alt="Kits" />
          <div className="gallery-overlay">02 // KITS</div>
        </div>
        <div className="gallery-item">
          <img src="https://placehold.co/800x600/020610/ff2a2a?text=TOURNAMENT+UI" alt="UI" />
          <div className="gallery-overlay">03 // UI</div>
        </div>
      </div>
    </section>
  );
}
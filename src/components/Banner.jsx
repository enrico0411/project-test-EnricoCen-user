import bgIdeas from "../assets/bg-ideas.png";

export default function Banner() {
  return (
    <section
      className="banner"
      style={{ backgroundImage: `url(${bgIdeas})` }}
    >
      <div className="banner-content">
        <h1>Ideas</h1>
        <p>Where all our great things begin</p>
        <span className="subtitle">
          Berita, insight, dan strategi terbaru dari Suitmedia
        </span>
      </div>
    </section>
  );
}

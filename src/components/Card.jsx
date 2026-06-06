export default function Card({ post }) {
  return (
    <div className="card">
      <div className="card-thumb">
        <img src={post.image} alt={post.title} loading="lazy" />
      </div>

      <div className="card-body">
        <span className="tag">{post.category}</span>
        <h3 className="card-title">{post.title}</h3>
        <p className="date">{post.date}</p>
        <p className="excerpt">{post.excerpt}</p>
      </div>
    </div>
  );
}

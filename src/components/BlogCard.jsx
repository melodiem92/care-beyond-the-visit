export default function BlogCard({ post }) {
  return (
    <article className="card blog-card">
      <p className="card-meta">{post.category} • {post.date}</p>
      <h3>{post.title}</h3>
      <p>{post.excerpt}</p>
      <button className="text-link" type="button">
        Read More
      </button>
    </article>
  )
}
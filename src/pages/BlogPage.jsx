import SectionTitle from '../components/SectionTitle'
import BlogCard from '../components/BlogCard'
import CTASection from '../components/CTASection'
import { blogPosts } from '../data'

export default function BlogPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <SectionTitle
            eyebrow="Blog and updates"
            title="News, education, and family guidance"
            text="Use this area for educational posts, community updates, family support content, and awareness campaigns."
          />
        </div>
      </section>

      <section className="section">
        <div className="container card-grid">
          {blogPosts.map((post) => (
            <BlogCard key={post.id} post={post} />
          ))}
        </div>
      </section>

      <CTASection
        title="Have a question after reading?"
        text="Reach out and request a conversation with the team."
      />
    </>
  )
}
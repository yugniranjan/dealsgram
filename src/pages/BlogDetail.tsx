import { useParams, Link } from "react-router-dom";
import { Calendar, Clock, ArrowLeft, Share2, Tag } from "lucide-react";
import Layout from "@/components/Layout";
import BlogCard from "@/components/BlogCard";
import SEO from "@/components/SEO";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import blogsData from "@/data/blogs.json";

const BlogDetail = () => {
  const { slug } = useParams();
  const { blogs } = blogsData;

  const blog = blogs.find((b) => b.slug === slug);
  const relatedBlogs = blogs.filter((b) => b.id !== blog?.id).slice(0, 3);

  if (!blog) {
    return (
      <Layout>
        <SEO
          title="Blog not found"
          description="The blog post you're looking for doesn't exist."
          url={`/blogs/${slug}`}
        />
        <div className="container-main py-20 text-center">
          <h1 className="text-2xl font-bold text-foreground mb-4">
            Blog not found
          </h1>
          <Link to="/blogs">
            <Button>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Blogs
            </Button>
          </Link>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <SEO
        title={blog.title}
        description={blog.excerpt}
        keywords={blog.tags}
        url={`/blogs/${blog.slug}`}
        type="article"
        article={{
          author: blog.author,
          publishedAt: blog.publishedAt,
        }}
      />

      <article className="bg-background">
        {/* Hero Image */}
        <div className="relative h-64 md:h-96 bg-secondary">
          <img
            src={blog.image}
            alt={blog.title}
            className="w-full h-full object-cover mix-blend-color-burn"
            onError={(e) => {
              e.currentTarget.src = "/apple-touch-icon.png";
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        </div>

        <div className="container-main py-10">
          <div className="max-w-3xl mx-auto">
            {/* Back Button */}
            <Link
              to="/blogs"
              className="inline-flex items-center text-primary hover:underline mb-6"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Blogs
            </Link>

            {/* Meta Info */}
            <div className="flex flex-wrap items-center gap-4 mb-4">
              <Badge className="bg-primary">{blog.category}</Badge>
              <span className="flex items-center gap-1 text-sm text-muted-foreground">
                <Calendar className="h-4 w-4" />
                {new Date(blog.publishedAt).toLocaleDateString("en-IN", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </span>
              <span className="flex items-center gap-1 text-sm text-muted-foreground">
                <Clock className="h-4 w-4" />
                {blog.readTime}
              </span>
            </div>

            {/* Title */}
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              {blog.title}
            </h1>

            {/* Author */}
            <p className="text-muted-foreground mb-6">
              By{" "}
              <span className="font-medium text-foreground">{blog.author}</span>
            </p>

            {/* Content */}
            <div className="prose prose-lg max-w-none mb-8">
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                {blog.excerpt}
              </p>
              <p className="text-foreground leading-relaxed">{blog.content}</p>
              <p className="text-foreground leading-relaxed mt-4">
                Shopping smart means not just finding the best prices, but also
                maximizing your savings through cashback offers. With Dealsgram,
                every purchase becomes an opportunity to earn money back.
              </p>
              <p className="text-foreground leading-relaxed mt-4">
                Here are some key tips to remember:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-foreground">
                <li>
                  Always check for active coupons before making a purchase
                </li>
                <li>Compare cashback rates across different stores</li>
                <li>Stack offers with bank discounts for maximum savings</li>
                <li>Keep an eye on flash deals for limited-time offers</li>
              </ul>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 mb-8">
              {blog.tags.map((tag) => (
                <Badge key={tag} variant="outline" className="capitalize">
                  <Tag className="h-3 w-3 mr-1" />
                  {tag}
                </Badge>
              ))}
            </div>

            {/* Share */}
            <div className="flex items-center gap-4 border-t border-b border-border py-4 mb-10">
              <span className="text-sm font-medium">Share this article:</span>
              <Button variant="outline" size="icon">
                <Share2 className="h-4 w-4" />
              </Button>
            </div>

            {/* Related Posts */}
            <div>
              <h2 className="section-title">Related Posts</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {relatedBlogs.map((relatedBlog) => (
                  <BlogCard
                    key={relatedBlog.id}
                    blog={relatedBlog}
                    variant="featured"
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </article>
    </Layout>
  );
};

export default BlogDetail;

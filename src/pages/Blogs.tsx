import { useState } from 'react';
import Layout from '@/components/Layout';
import BlogCard from '@/components/BlogCard';
import SEO from '@/components/SEO';
import { Button } from '@/components/ui/button';
import blogsData from '@/data/blogs.json';
import siteData from '@/data/siteData.json';

const Blogs = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const { blogs, blogCategories } = blogsData;

  const featuredBlogs = blogs.filter(blog => blog.featured);
  const filteredBlogs = selectedCategory === 'all' 
    ? blogs 
    : blogs.filter(blog => blog.category.toLowerCase() === selectedCategory.toLowerCase());

  return (
    <Layout>
      <SEO 
        title="Dealsgram Blog - Shopping Tips & Tricks"
        description={siteData.seo.blogs.description}
        keywords={siteData.seo.blogs.keywords}
        url="/blogs"
      />
      
      <div className="bg-secondary/30 min-h-screen py-10">
        <div className="container-main">
          {/* Header */}
          <div className="text-center mb-10">
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
              Dealsgram Blog
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Expert shopping tips, deal alerts, and guides to maximize your savings
            </p>
          </div>

          {/* Featured Posts */}
          <div className="mb-12">
            <h2 className="section-title">Featured Posts</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {featuredBlogs.slice(0, 3).map((blog) => (
                <BlogCard key={blog.id} blog={blog} variant="featured" />
              ))}
            </div>
          </div>

          {/* Category Filters */}
          <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-4 mb-6">
            {blogCategories.map((category) => (
              <Button
                key={category.id}
                variant={selectedCategory === category.id ? 'default' : 'outline'}
                size="sm"
                onClick={() => setSelectedCategory(category.id)}
                className="whitespace-nowrap"
              >
                {category.name}
              </Button>
            ))}
          </div>

          {/* All Posts */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredBlogs.map((blog) => (
              <BlogCard key={blog.id} blog={blog} />
            ))}
          </div>

          {filteredBlogs.length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No posts found in this category.</p>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
};

export default Blogs;

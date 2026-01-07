import { Link } from "react-router-dom";
import { Calendar, Clock, ArrowRight } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const BlogCard = ({ blog, variant = "default" }) => {
  if (variant === "featured") {
    return (
      <Link to={`/blogs/${blog.slug}`}>
        <Card className="overflow-hidden card-hover h-full">
          <div className="relative h-48 md:h-64">
            <img
              src={blog.image}
              alt={blog.title}
              className="w-full h-full object-cover mix-blend-color-burn"
              onError={(e) => {
                e.currentTarget.src = "/apple-touch-icon.png";
              }}
            />
            <Badge className="absolute top-3 left-3 bg-primary">
              {blog.category}
            </Badge>
          </div>
          <div className="p-5">
            <h3 className="text-lg font-semibold text-foreground mb-2 line-clamp-2">
              {blog.title}
            </h3>
            <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
              {blog.excerpt}
            </p>
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <div className="flex items-center gap-4">
                <span className="flex items-center gap-1">
                  <Calendar className="h-3 w-3" />
                  {new Date(blog.publishedAt).toLocaleDateString("en-IN", {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                  })}
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="h-3 w-3" />
                  {blog.readTime}
                </span>
              </div>
              <span className="text-primary font-medium flex items-center gap-1">
                Read More <ArrowRight className="h-3 w-3" />
              </span>
            </div>
          </div>
        </Card>
      </Link>
    );
  }

  return (
    <Link to={`/blogs/${blog.slug}`}>
      <Card className="overflow-hidden card-hover flex flex-col md:flex-row h-full">
        <div className="md:w-1/3 h-32 md:h-auto">
          <img
            src={blog.image}
            alt={blog.title}
            className="w-full h-full object-cover mix-blend-color-burn"
            onError={(e) => {
              e.currentTarget.src = "/apple-touch-icon.png";
            }}
          />
        </div>
        <div className="p-4 md:w-2/3 flex flex-col justify-center">
          <Badge className="w-fit mb-2 bg-secondary text-secondary-foreground">
            {blog.category}
          </Badge>
          <h3 className="font-semibold text-foreground mb-2 line-clamp-2">
            {blog.title}
          </h3>
          <p className="text-sm text-muted-foreground line-clamp-2 mb-2">
            {blog.excerpt}
          </p>
          <div className="flex items-center gap-4 text-xs text-muted-foreground">
            <span className="flex items-center gap-1">
              <Calendar className="h-3 w-3" />
              {new Date(blog.publishedAt).toLocaleDateString("en-IN", {
                day: "numeric",
                month: "short",
              })}
            </span>
            <span className="flex items-center gap-1">
              <Clock className="h-3 w-3" />
              {blog.readTime}
            </span>
          </div>
        </div>
      </Card>
    </Link>
  );
};

export default BlogCard;

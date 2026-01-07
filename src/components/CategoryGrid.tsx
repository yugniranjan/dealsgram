import { Link } from 'react-router-dom';
import siteData from '@/data/siteData.json';

const CategoryGrid = () => {
  const { categories } = siteData;

  return (
    <section className="py-8">
      <div className="container-main">
        <h2 className="section-title">Top Categories</h2>
        <div className="flex gap-4 overflow-x-auto scrollbar-hide pb-4">
          {categories.map((category) => (
            <Link
              key={category.id}
              to={`/stores?category=${category.slug}`}
              className="flex flex-col items-center gap-2 min-w-[100px] group"
            >
              <div className="w-20 h-20 md:w-24 md:h-24 rounded-full overflow-hidden bg-secondary p-1 card-hover">
                <img
                  src={category.image}
                  alt={category.name}
                  className="w-full h-full object-cover rounded-full"
                />
              </div>
              <span className="text-xs md:text-sm font-medium text-center text-foreground group-hover:text-primary transition-colors">
                {category.name}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategoryGrid;

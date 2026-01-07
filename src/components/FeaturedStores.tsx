import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import StoreCard from './StoreCard';
import storesData from '@/data/stores.json';

const FeaturedStores = () => {
  const featuredStores = storesData.stores.filter(store => store.featured);

  return (
    <section className="py-10 bg-secondary/50">
      <div className="container-main">
        <div className="flex items-center justify-between mb-6">
          <h2 className="section-title mb-0">Popular Stores</h2>
          <Link to="/stores">
            <Button variant="ghost" size="sm" className="text-primary">
              View All <ArrowRight className="h-4 w-4 ml-1" />
            </Button>
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {featuredStores.slice(0, 6).map((store) => (
            <StoreCard key={store.id} store={store} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedStores;

import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import siteData from '@/data/siteData.json';

const HeroBanner = () => {
  const { heroBanners } = siteData;

  return (
    <section className="relative">
      <div className="container-main py-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {heroBanners.map((banner) => (
            <div
              key={banner.id}
              className="relative rounded-xl overflow-hidden cursor-pointer group card-hover h-40 md:h-48"
            >
              <img
                src={banner.image}
                alt={banner.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent" />
              <div className="absolute bottom-4 left-4 text-white">
                <p className="text-xs font-medium opacity-80">{banner.store}</p>
                <h3 className="text-lg font-bold">{banner.subtitle}</h3>
                <div className="badge-cashback mt-2">
                  <span className="w-5 h-5 bg-white rounded-full flex items-center justify-center text-xs font-bold text-primary">CK</span>
                  {banner.cashback}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroBanner;

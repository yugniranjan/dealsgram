// import Layout from '@/components/Layout';
// import HeroBanner from '@/components/HeroBanner';
// import CategoryGrid from '@/components/CategoryGrid';
// import FlashDeals from '@/components/FlashDeals';
// import FeaturedStores from '@/components/FeaturedStores';
// import TopDeals from '@/components/TopDeals';
// import StatsSection from '@/components/StatsSection';
// import SEO from '@/components/SEO';
import CategoryGrid from '@/components/CategoryGrid';
import FeaturedStores from '@/components/FeaturedStores';
import FlashDeals from '@/components/FlashDeals';
import HeroBanner from '@/components/HeroBanner';
import Layout from '@/components/Layout';
import SEO from '@/components/SEO';
import StatsSection from '@/components/StatsSection';
import TopDeals from '@/components/TopDeals';
import siteData from '@/data/siteData.json';

const Index = () => {
  return (
    <Layout>
      <SEO
        title={null}
        description={siteData.seo.home.description}
        keywords={siteData.seo.home.keywords}
        url="/"
      />
      
      {/* Hero Banner Carousel */}
      <HeroBanner />
      
      {/* Top Categories */}
      <CategoryGrid />
      
      {/* Flash Deals Section */}
      <FlashDeals />
      
      {/* Featured Stores */}
      <FeaturedStores />
      
      {/* Top Deals */}
      <TopDeals />
      
      {/* Stats Section */}
      <StatsSection />
    </Layout>
  );
};

export default Index;

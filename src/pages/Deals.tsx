import { useState } from "react";
import { Clock, Tag, ArrowRight } from "lucide-react";
import Layout from "@/components/Layout";
import SEO from "@/components/SEO";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import dealsData from "@/data/deals.json";
import siteData from "@/data/siteData.json";

const Deals = () => {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const { flashDeals, topDeals, dealCategories } = dealsData;

  const allDeals = [...topDeals];

  const filteredDeals =
    selectedCategory === "all"
      ? allDeals
      : selectedCategory === "flash"
      ? flashDeals
      : allDeals;

  return (
    <Layout>
      <SEO
        title="Best Deals & Offers Today"
        description={siteData.seo.deals.description}
        keywords={siteData.seo.deals.keywords}
        url="/deals"
      />

      <div className="bg-secondary/30 min-h-screen">
        {/* Flash Deals Banner */}
        <div className="flash-deals-section py-10">
          <div className="container-main">
            <div className="text-center mb-8">
              <h1 className="text-3xl md:text-4xl font-extrabold text-white mb-2">
                Best Deals & Offers
              </h1>
              <p className="text-white/80">
                Don't miss out on these amazing deals with cashback
              </p>
            </div>

            {/* Flash Deals Carousel */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {flashDeals.slice(0, 6).map((deal) => (
                <Card
                  key={deal.id}
                  className="bg-white rounded-xl overflow-hidden cursor-pointer card-hover"
                >
                  <div className="aspect-square bg-secondary p-4 flex items-center justify-center">
                    <img
                      src={deal.image}
                      alt={deal.title}
                      className="w-full h-full object-contain mix-blend-color-burn"
                      onError={(e) => {
                        e.currentTarget.src = "/apple-touch-icon.png";
                      }}
                    />
                  </div>
                  <div className="p-3">
                    <p className="text-xs text-muted-foreground truncate">
                      {deal.store}
                    </p>
                    <h4 className="text-sm font-medium text-foreground truncate mb-2">
                      {deal.title}
                    </h4>
                    <span className="badge-cashback text-xs">
                      {deal.cashback}
                    </span>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>

        {/* All Deals Section */}
        <div className="container-main py-10">
          {/* Category Filters */}
          <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-4 mb-6">
            {dealCategories.map((category) => (
              <Button
                key={category.id}
                variant={
                  selectedCategory === category.id ? "default" : "outline"
                }
                size="sm"
                onClick={() => setSelectedCategory(category.id)}
                className="whitespace-nowrap"
              >
                {category.name}
              </Button>
            ))}
          </div>

          {/* Deals Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredDeals.map((deal) => (
              <Card key={deal.id} className="overflow-hidden card-hover">
                <div className="h-48 bg-secondary flex items-center justify-center">
                  <img
                    src={deal.image}
                    alt={deal.title}
                    className="w-full h-full object-cover mix-blend-color-burn"
                    onError={(e) => {
                      e.currentTarget.src = "/apple-touch-icon.png";
                    }}
                  />
                </div>
                <div className="p-5">
                  <div className="flex items-center gap-2 mb-3">
                    <Tag className="h-4 w-4 text-primary" />
                    <span className="text-sm font-medium text-primary">
                      {deal.store}
                    </span>
                    {deal.featured && (
                      <Badge className="bg-Dealsgram-green text-white">
                        Featured
                      </Badge>
                    )}
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">
                    {deal.title}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    {deal.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="badge-cashback">{deal.cashback}</span>
                    <Button size="sm">
                      Get Deal <ArrowRight className="h-4 w-4 ml-1" />
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Deals;

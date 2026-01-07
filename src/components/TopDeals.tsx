import { Link } from "react-router-dom";
import { ArrowRight, Tag } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import dealsData from "@/data/deals.json";

const TopDeals = () => {
  const { topDeals } = dealsData;

  return (
    <section className="py-10">
      <div className="container-main">
        <div className="flex items-center justify-between mb-6">
          <h2 className="section-title mb-0">Top Deals</h2>
          <Link to="/deals">
            <Button variant="ghost" size="sm" className="text-primary">
              View All <ArrowRight className="h-4 w-4 ml-1" />
            </Button>
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {topDeals.slice(0, 6).map((deal) => (
            <Card key={deal.id} className="overflow-hidden card-hover">
              <div className="h-40 bg-secondary flex items-center justify-center">
                <img
                  src={deal.image}
                  alt={deal.title}
                  className="w-full h-full object-cover mix-blend-color-burn"
                  onError={(e) => {
                    e.currentTarget.src = "/apple-touch-icon.png";
                  }}
                />
              </div>
              <div className="p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Tag className="h-4 w-4 text-primary" />
                  <span className="text-xs font-medium text-primary">
                    {deal.store}
                  </span>
                </div>
                <h3 className="font-semibold text-foreground mb-2">
                  {deal.title}
                </h3>
                <p className="text-sm text-muted-foreground mb-3">
                  {deal.description}
                </p>
                <div className="flex items-center justify-between">
                  <span className="badge-cashback">{deal.cashback}</span>
                  <Button size="sm" variant="outline">
                    Get Deal
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TopDeals;

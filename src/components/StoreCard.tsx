import { Link } from "react-router-dom";
import { Star, ExternalLink } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { withImagePrefix } from "@/lib/withImagePrefix";
import { cn } from "@/lib/utils";
import { ImageUrlPrefix } from "@/lib/Constant";

const StoreCard = ({ store }) => {
  const imagePrefix = withImagePrefix(store.logo);

  console.log("Store Logo URL:", imagePrefix);
  return (
    <Card className="overflow-hidden card-hover bg-card">
      <div className="p-4">
        {/* Store Logo */}
        <div className="h-20 flex items-center justify-center bg-secondary rounded-lg mb-4">
          <img
            src={imagePrefix || "/apple-touch-icon.png"}
            alt={store.name}
            className={cn(
              "max-h-12 max-w-full object-contain",
              imagePrefix?.startsWith(ImageUrlPrefix)
                ? "opacity-100"
                : "opacity-50 grayscale",
            )}
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = "/apple-touch-icon.png";
            }}
          />
        </div>

        {/* Store Info */}
        <div className="text-center">
          <h3 className="font-semibold text-foreground mb-1">{store.name}</h3>
          <div className="flex items-center justify-center gap-1 mb-2">
            <Star className="h-4 w-4 fill-Dealsgram-yellow text-Dealsgram-yellow" />
            <span className="text-sm text-muted-foreground">
              {store.rating}
            </span>
          </div>
          <div className="badge-cashback mx-auto mb-3">
            {store.cashback} {store.cashbackType}
          </div>
          <p className="text-xs text-muted-foreground mb-3">
            {store.totalCoupons} Coupons Available
          </p>
          <Link to={`${store.website_url}`} target="_blank" rel="noopener noreferrer">
            <Button className="w-full" size="sm">
              <span>Shop & Earn</span>
              <ExternalLink className="h-4 w-4 ml-2" />
            </Button>
          </Link>
        </div>
      </div>
    </Card>
  );
};

export default StoreCard;

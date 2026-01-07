import { useState, useEffect } from "react";
import { Clock } from "lucide-react";
import { Card } from "@/components/ui/card";
import dealsData from "@/data/deals.json";

const FlashDeals = () => {
  const { flashDeals } = dealsData;
  const [timeLeft, setTimeLeft] = useState({
    hours: 0,
    minutes: 15,
    seconds: 5,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        }
        return prev;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (num) => num.toString().padStart(2, "0");

  return (
    <section className="flash-deals-section py-10">
      <div className="container-main">
        {/* Header */}
        <div className="text-center mb-8">
          <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
            FLASH DEALS
          </h2>
          <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-full px-4 py-2">
            <Clock className="h-5 w-5 text-white" />
            <span className="text-white font-semibold">
              Ends in {formatTime(timeLeft.hours)}:
              {formatTime(timeLeft.minutes)}:{formatTime(timeLeft.seconds)}
            </span>
          </div>
        </div>

        {/* Deals Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {flashDeals.map((deal) => (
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
                {deal.originalPrice > 0 && (
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs text-muted-foreground line-through">
                      ₹{deal.originalPrice}
                    </span>
                    <span className="text-sm font-bold text-foreground">
                      ₹{deal.discountedPrice}
                    </span>
                  </div>
                )}
                <span className="badge-cashback text-xs">{deal.cashback}</span>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FlashDeals;

import { Users, Store, CreditCard, Star } from 'lucide-react';
import siteData from '@/data/siteData.json';

const StatsSection = () => {
  const { stats } = siteData;

  const statItems = [
    { icon: CreditCard, label: 'Total Cashback Paid', value: stats.totalCashbackPaid },
    { icon: Users, label: 'Happy Users', value: stats.activeUsers },
    { icon: Store, label: 'Partner Stores', value: stats.partnerStores },
    { icon: Star, label: 'Average Rating', value: stats.averageRating },
  ];

  return (
    <section className="py-12 bg-primary">
      <div className="container-main">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {statItems.map((stat, index) => (
            <div key={index} className="text-center text-primary-foreground">
              <stat.icon className="h-8 w-8 mx-auto mb-3 opacity-90" />
              <div className="text-2xl md:text-3xl font-bold mb-1">{stat.value}</div>
              <div className="text-sm opacity-80">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;

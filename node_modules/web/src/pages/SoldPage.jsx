import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import pb from '@/lib/pocketbaseClient';
import PaintingCard from '@/components/PaintingCard';
import PaintingModal from '@/components/PaintingModal';
import { Skeleton } from '@/components/ui/skeleton';

const SoldPage = () => {
  const [paintings, setPaintings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedPainting, setSelectedPainting] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    fetchOrderedSoldPaintings();
  }, []);

  const fetchOrderedSoldPaintings = async () => {
    try {
      setLoading(true);
      const paintingsData = await pb.collection('paintings').getFullList({
        filter: 'status="sold"',
        $autoCancel: false
      });

      const orderData = await pb.collection('painting_order').getFullList({
        sort: 'order_index',
        $autoCancel: false
      });

      if (orderData.length > 0) {
        const orderMap = new Map(orderData.map(o => [o.painting_id, o.order_index]));
        paintingsData.sort((a, b) => {
          const orderA = orderMap.has(a.id) ? orderMap.get(a.id) : 999999;
          const orderB = orderMap.has(b.id) ? orderMap.get(b.id) : 999999;
          return orderA - orderB;
        });
      }

      setPaintings(paintingsData);
    } catch (error) {
      console.error('Error fetching sold paintings:', error);
    } finally {
      setLoading(false);
    }
  };

  const handlePaintingClick = (painting) => {
    setSelectedPainting(painting);
    setIsModalOpen(true);
  };

  return (
    <>
      <Helmet>
        <title>Archives - A Canvas in Time</title>
        <meta name="description" content="View our collection of sold artworks, now part of private collections around the world." />
      </Helmet>

      <div className="flex flex-col min-h-screen">
        {/* Page Header - Marble Hero Background */}
        <header className="marble-bg-hero pt-36 pb-24 border-b border-border/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="heading-serif text-5xl md:text-6xl mb-6 text-foreground tracking-wide drop-shadow-md bg-background/40 inline-block px-8 py-4 backdrop-blur-sm"
            >
              The Archives
            </motion.h1>
            <div className="w-24 h-[2px] bg-primary mx-auto mb-8 shadow-sm"></div>
            <p className="text-foreground/90 text-lg max-w-2xl mx-auto font-serif italic drop-shadow-sm font-medium bg-background/40 inline-block px-6 py-2 backdrop-blur-sm">
              These artworks have found their homes with collectors who appreciate their unique stories and beauty.
            </p>
          </div>
        </header>

        {/* Content Section - Marble Section Background */}
        <section className="marble-bg-section flex-grow py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {loading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10">
                {[...Array(8)].map((_, i) => (
                  <div key={i} className="space-y-6 glass-panel p-4">
                    <Skeleton className="aspect-[3/4] w-full rounded-none bg-card/50" />
                    <Skeleton className="h-6 w-3/4 mx-auto bg-card/50" />
                    <Skeleton className="h-4 w-1/2 mx-auto bg-card/50" />
                  </div>
                ))}
              </div>
            ) : paintings.length > 0 ? (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10">
                  {paintings.map((painting) => (
                    <PaintingCard
                      key={painting.id}
                      painting={painting}
                      onClick={() => handlePaintingClick(painting)}
                      isSold={true}
                    />
                  ))}
                </div>
                <div className="mt-20 text-center glass-panel inline-block mx-auto px-8 py-4">
                  <div className="w-12 h-[1px] bg-border mx-auto mb-4"></div>
                  <p className="text-xs text-foreground/80 tracking-widest uppercase font-semibold">
                    Collected by private buyers globally
                  </p>
                </div>
              </>
            ) : (
              <div className="text-center py-32 glass-panel">
                <p className="text-foreground/80 tracking-widest uppercase font-medium">No archived artworks to display yet.</p>
              </div>
            )}
          </div>
        </section>
      </div>

      <PaintingModal
        painting={selectedPainting}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        isSold={true}
      />
    </>
  );
};

export default SoldPage;
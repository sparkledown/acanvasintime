import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import pb from '@/lib/pocketbaseClient';
import PaintingCard from '@/components/PaintingCard';
import PaintingModal from '@/components/PaintingModal';
import { Skeleton } from '@/components/ui/skeleton';

const PaintingsPage = () => {
  const [paintings, setPaintings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedPainting, setSelectedPainting] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('All');

  useEffect(() => {
    fetchOrderedPaintings();
  }, []);

  const fetchOrderedPaintings = async () => {
    try {
      setLoading(true);
      const paintingsData = await pb.collection('paintings').getFullList({
        filter: 'status="available"',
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
      console.error('Error fetching paintings:', error);
    } finally {
      setLoading(false);
    }
  };

  const categories = ['All', 'Dance Forms', 'Spiritual', 'People', 'Nature', 'Sports', 'Others'];

  const filteredPaintings = selectedCategory === 'All'
    ? paintings
    : paintings.filter(p => p.category === selectedCategory);

  const handlePaintingClick = (painting) => {
    setSelectedPainting(painting);
    setIsModalOpen(true);
  };

  return (
    <>
      <Helmet>
        <title>Gallery - A Canvas in Time</title>
        <meta name="description" content="Browse our collection of available contemporary artworks. Dance forms, spiritual art, and more." />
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
              The Gallery
            </motion.h1>
            <div className="w-24 h-[2px] bg-primary mx-auto mb-8 shadow-sm"></div>
            <p className="text-foreground/90 text-lg max-w-2xl mx-auto font-serif italic drop-shadow-sm font-medium bg-background/40 inline-block px-6 py-2 backdrop-blur-sm">
              Explore our collection of original artworks, each piece carefully crafted to bring beauty and meaning to your space.
            </p>
          </div>
        </header>

        {/* Content Section - Marble Section Background */}
        <section className="marble-bg-section flex-grow py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-16 flex flex-wrap justify-center gap-6">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-6 py-2 text-xs tracking-widest uppercase transition-all duration-500 border-b-2 font-semibold ${
                    selectedCategory === category
                      ? 'border-foreground text-foreground bg-background/50 backdrop-blur-sm shadow-sm'
                      : 'border-transparent text-foreground/70 hover:text-foreground hover:border-border hover:bg-background/30'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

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
            ) : filteredPaintings.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10">
                {filteredPaintings.map((painting) => (
                  <PaintingCard
                    key={painting.id}
                    painting={painting}
                    onClick={() => handlePaintingClick(painting)}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-32 glass-panel">
                <p className="text-foreground/80 tracking-widest uppercase font-medium">This collection is currently sold out. <br />
                You can view previously available works in the Sold section.</p>
              </div>
            )}
          </div>
        </section>
      </div>

      <PaintingModal
        painting={selectedPainting}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </>
  );
};

export default PaintingsPage;
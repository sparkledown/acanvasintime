import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronRight } from 'lucide-react';
import useEmblaCarousel from 'embla-carousel-react';
import pb from '@/lib/pocketbaseClient';
import { Button } from '@/components/ui/button';
import { useTestimonials } from '@/hooks/useTestimonials';
import PaintingCard from '@/components/PaintingCard';
import TestimonialCard from '@/components/TestimonialCard';
import PaintingModal from '@/components/PaintingModal';
import { Skeleton } from '@/components/ui/skeleton';
import { useLocation } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';

const HomePage = () => {
  const [featuredPaintings, setFeaturedPaintings] = useState([]);
  const [loadingFeatured, setLoadingFeatured] = useState(true);
  const { testimonials } = useTestimonials();
  const [selectedPainting, setSelectedPainting] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const location = useLocation();

  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: 'start' });

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  useEffect(() => {
    fetchFeaturedPaintings();
  }, []);

  useEffect(() => {
    if (location.hash === '#testimonials') {
      const el = document.getElementById('testimonials');
      if (el) {
        setTimeout(() => {
          el.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    }
  }, [location.pathname, location.hash]);

  useEffect(() => {
  if (!location.hash) {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}, [location.pathname]);

  const fetchFeaturedPaintings = async () => {
    try {
      setLoadingFeatured(true);
      console.log('Starting fetchFeaturedPaintings...');

      // 1. Fetch featured_paintings records
      // Note: In the database schema, 'painting_id' is a text field, NOT a relation field.
      // Therefore, the 'expand' parameter will not work. We must fetch the IDs and then fetch the paintings.
      const featuredData = await pb.collection('featured_paintings').getFullList({
        sort: '+featured_order',
        $autoCancel: false
      });

      console.log('(1) Raw featured_paintings response:', featuredData);

      if (!featuredData || featuredData.length === 0) {
        console.log('No featured paintings found in collection.');
        setFeaturedPaintings([]);
        return;
      }

      // 2. Extract the painting_id text fields
      const paintingIds = featuredData.map(record => record.painting_id).filter(Boolean);
      console.log('(2) Extracted painting_id field values:', paintingIds);

      if (paintingIds.length === 0) {
        setFeaturedPaintings([]);
        return;
      }

      // 3. Fetch the actual paintings from the 'paintings' collection using the extracted IDs
      const filterString = paintingIds.map(id => `id="${id}"`).join(' || ');
      const paintingsData = await pb.collection('paintings').getFullList({
        filter: filterString,
        $autoCancel: false
      });

      // 4. Map and sort the paintings to match the original featured_order
      const sortedPaintings = featuredData
        .map(f => paintingsData.find(p => p.id === f.painting_id))
        .filter(Boolean);

      console.log('(3) Mapped paintings array before setFeaturedPaintings:', sortedPaintings);

      setFeaturedPaintings(sortedPaintings);

    } catch (error) {
      console.error('(4) Error caught in fetchFeaturedPaintings:', error);
    } finally {
      console.log('(5) Setting loading state to false');
      setLoadingFeatured(false);
    }
  };

  const handlePaintingClick = (painting) => {
    setSelectedPainting(painting);
    setIsModalOpen(true);
  };

  return (
    <>
      <Helmet>
        <title>A Canvas in Time - Timeless Art, Contemporary Vision</title>
        <meta name="description" content="Discover unique contemporary artworks by Princy V Thomas. Explore abstract paintings, Kerala dance forms, and spiritual art. Custom commissions available." />
      </Helmet>

      <div className="flex flex-col min-h-screen">
        {/* HERO SECTION - Marble Hero Background */}
        <section className="marble-bg-hero h-[90vh] flex items-center justify-center overflow-hidden">
          {/* Subtle gradient just at the bottom edge to blend with the next section */}
          <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[rgba(255,255,255,0.65)] to-transparent pointer-events-none z-[1]" aria-hidden="true" />

          {/* Hero Content */}
          <div className="text-center px-4 max-w-5xl mx-auto w-full">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.4, ease: [0.2, 0.65, 0.3, 0.9], delay: 0.1 }}
            >
              <h1 className="heading-serif text-5xl md:text-7xl lg:text-8xl mb-8 text-foreground tracking-wider drop-shadow-md">
                A Canvas in <span className="text-primary italic">Time</span>
              </h1>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, ease: "easeOut", delay: 0.5 }}
            >
              <p className="text-lg md:text-xl text-foreground/90 tracking-widest uppercase mb-12 max-w-2xl mx-auto leading-loose drop-shadow-sm font-semibold">
                Timeless Art, Contemporary Vision
              </p>
              <Link to="/paintings">
                <Button size="lg" className="h-14 px-10 rounded-none bg-background/80 backdrop-blur-sm border border-foreground text-foreground hover:bg-foreground hover:text-background tracking-widest uppercase transition-all duration-500 hover:shadow-lg">
                  Explore Collection
                </Button>
              </Link>
            </motion.div>
          </div>
        </section>

        {/* FEATURED PAINTINGS - Marble Section Background */}
        <section className="marble-bg-section py-32 border-t border-border/40">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-20">
              <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="heading-serif text-4xl md:text-5xl mb-6 text-foreground tracking-wide drop-shadow-sm"
              >
                Featured Works
              </motion.h2>
              <div className="w-24 h-[1px] bg-primary mx-auto mb-6"></div>
              <p className="text-foreground/80 tracking-widest uppercase text-sm font-medium">
                Curated selections from the studio
              </p>
            </div>

            {loadingFeatured ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-16">
                {[...Array(4)].map((_, i) => (
                  <div key={i} className="space-y-6">
                    <Skeleton className="aspect-[3/4] w-full rounded-none bg-card border border-border" />
                    <Skeleton className="h-6 w-3/4 mx-auto bg-card" />
                    <Skeleton className="h-4 w-1/2 mx-auto bg-card" />
                  </div>
                ))}
              </div>
            ) : featuredPaintings.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-16">
                {featuredPaintings.map((painting) => (
                  <PaintingCard
                    key={painting.id}
                    painting={painting}
                    onClick={() => handlePaintingClick(painting)}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-20 bg-card/50 backdrop-blur-sm border border-border">
                <p className="text-foreground/80 tracking-widest uppercase">Curating collection...</p>
              </div>
            )}

            <div className="text-center">
              <Link to="/paintings">
                <Button variant="link" className="text-foreground hover:text-primary tracking-widest uppercase transition-all duration-300 group font-semibold">
                  View Complete Gallery
                  <ArrowRight className="ml-3 h-4 w-4 transition-transform duration-300 group-hover:translate-x-2" />
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* TESTIMONIALS SECTION */}
        {testimonials.length > 0 && (
          <section id="testimonials" className="marble-bg-section py-32 border-t border-border/40">
            <div className="noise-overlay z-0"></div>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
              <div className="flex justify-between items-end mb-16">
                <div>
                  <motion.h2 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="heading-serif text-4xl md:text-5xl mb-6 text-foreground tracking-wide drop-shadow-sm"
                  >
                    Collector's Voices
                  </motion.h2>
                  <div className="w-24 h-[1px] bg-primary mb-6"></div>
                </div>
                <Button 
                  variant="outline" 
                  size="icon" 
                  onClick={scrollNext}
                  className="rounded-full w-12 h-12 border-border bg-card/80 backdrop-blur-sm text-foreground hover:bg-foreground hover:text-background transition-all duration-300"
                  aria-label="Next testimonial"
                >
                  <ChevronRight className="h-5 w-5" />
                </Button>
              </div>

              <div className="overflow-hidden" ref={emblaRef}>
                <div className="flex gap-8">
                  {testimonials.map((testimonial, index) => (
                    <div key={testimonial.id} className="flex-[0_0_100%] md:flex-[0_0_50%] lg:flex-[0_0_33.333%] min-w-0 pb-8">
                      <TestimonialCard testimonial={testimonial} index={index} />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* COMMISSION CTA */}
        <section className="marble-bg-section py-32 border-t border-border/40 relative">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="glass-panel p-16 md:p-24"
            >
              <h2 className="heading-serif text-4xl md:text-5xl mb-8 text-foreground tracking-wide drop-shadow-sm">Commission a Masterpiece</h2>
              <p className="text-foreground/80 leading-loose mb-12 max-w-2xl mx-auto font-serif italic text-lg">
                "Art is not what you see, but what you make others see." Let us collaborate to bring your unique vision to life on canvas.
              </p>
              <Link to="/contact">
                <Button size="lg" className="h-14 px-12 rounded-none bg-foreground text-background hover:bg-foreground/90 tracking-widest uppercase transition-all duration-500">
                  Begin the Journey
                </Button>
              </Link>
            </motion.div>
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

export default HomePage;
import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';

const AboutPage = () => {
  return (
    <>
      <Helmet>
        <title>About - A Canvas in Time</title>
        <meta name="description" content="Learn about Princy V Thomas and the story behind A Canvas in Time. Discover the inspiration and vision behind each artwork." />
      </Helmet>

      <div className="flex flex-col min-h-screen">
        {/* Page Header - Marble Hero Background */}
        <header className="marble-bg-hero pt-36 pb-24 border-b border-border/30">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }} 
              animate={{ opacity: 1, y: 0 }} 
              transition={{ duration: 0.8 }} 
              className="heading-serif text-5xl md:text-6xl mb-6 text-foreground tracking-wide drop-shadow-md bg-background/40 inline-block px-10 py-4 backdrop-blur-sm"
            >
              The Artist
            </motion.h1>
            <div className="w-24 h-[2px] bg-primary mx-auto shadow-sm"></div>
          </div>
        </header>

        {/* Content Section - Marble Section Background */}
        <section className="marble-bg-section flex-grow py-24">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            
            <div className="mb-32">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                <motion.div 
                  initial={{ opacity: 0, x: -30 }} 
                  whileInView={{ opacity: 1, x: 0 }} 
                  viewport={{ once: true }} 
                  transition={{ duration: 1 }} 
                  className="relative aspect-[4/5] overflow-hidden glass-panel p-3"
                >
                  <img src="https://horizons-cdn.hostinger.com/59d182cb-64df-4f17-a51e-f96361bcc1fd/whatsapp-image-2026-04-10-at-5.08.07-pm-1-GLEf7.jpeg" alt="Artist Princy V Thomas" className="w-full h-full object-cover shadow-sm" />
                </motion.div>
                <motion.div 
                  initial={{ opacity: 0, x: 30 }} 
                  whileInView={{ opacity: 1, x: 0 }} 
                  viewport={{ once: true }} 
                  transition={{ duration: 1, delay: 0.2 }}
                  className="glass-panel p-10 md:p-12"
                >
                  <h2 className="heading-serif text-3xl mb-8 text-foreground tracking-wide">Princy V Thomas</h2>
                  <div className="space-y-6 text-foreground/80 leading-loose font-serif text-lg font-medium">
                    <p>
                      I am a contemporary artist based in Bangalore, India. My journey with art did not begin with painting, but with simple sketches during childhood, something I did to pass time without any larger intention. Over time, what started as a quiet habit slowly grew into something deeper. I found myself returning to it more often, drawn not just to the act but to the feeling it created. Somewhere along the way, I fell in love with the process.
                    </p>
                    <p>
                      Today, my work is an exploration of emotion, movement, and form. I am deeply inspired by Kerala’s rich cultural heritage, especially its classical dance forms like Kathakali and Mohiniyattam. Their grace, expression, and storytelling often find their way into my paintings in abstract and evolving forms. At the same time, I enjoy stepping beyond the familiar. While tradition influences me, I am equally drawn to experimenting with new ideas, subjects, and styles, allowing each piece to take its own direction.
                    </p>
                    <p>
                      I primarily work with oil, acrylic, and mixed media, letting the materials guide the process as much as intention does. For me, every painting is less about perfection and more about discovery, an attempt to capture something felt rather than something seen.
                    </p>
                  </div>
                </motion.div>
              </div>
            </div>

            <motion.div 
              initial={{ opacity: 0, y: 30 }} 
              whileInView={{ opacity: 1, y: 0 }} 
              viewport={{ once: true }} 
              transition={{ duration: 1 }} 
              className="mb-32 py-20 px-10 md:px-20 glass-panel text-center"
            >
              <h2 className="heading-serif text-3xl mb-8 text-foreground tracking-wide">The Name</h2>
              <div className="w-16 h-[2px] bg-primary mx-auto mb-10 shadow-sm"></div>
              <div className="space-y-6 text-foreground/80 leading-loose font-serif text-lg max-w-3xl mx-auto font-medium">
                <p>
                  'A Canvas In Time' reflects the essence of what I create. Each artwork is more than just paint on canvas—it is a moment captured, a feeling preserved, a story told across the boundaries of time.
                </p>
                <p>
                  Art has the unique ability to transcend temporal limitations. A painting created today can speak to someone decades from now, evoking emotions and memories that bridge generations.
                </p>
                <p>
                  This philosophy guides my work. I strive to create pieces that embody timeless qualities—beauty, depth, authenticity. Each canvas is an exploration of how we experience time through art.
                </p>
              </div>
            </motion.div>

            <div className="text-center glass-panel p-16 max-w-4xl mx-auto">
              <h2 className="heading-serif text-3xl mb-6 text-foreground tracking-wide">Let's Create Together</h2>
              <p className="text-foreground/80 font-serif italic text-lg mb-10 max-w-2xl mx-auto font-medium">
                Interested in commissioning a custom piece or learning more about available artworks? I would love to hear from you.
              </p>
              <div className="flex flex-col sm:flex-row gap-6 justify-center">
                <Link to="/paintings">
                  <Button size="lg" className="h-14 px-10 rounded-none bg-foreground text-background hover:bg-foreground/90 tracking-widest uppercase transition-all duration-500 shadow-md">
                    View Collection
                  </Button>
                </Link>
                <Link to="/contact">
                  <Button size="lg" variant="outline" className="h-14 px-10 rounded-none border-foreground/30 bg-card/50 text-foreground hover:bg-foreground hover:text-background tracking-widest uppercase transition-all duration-500 shadow-sm">
                    Get in Touch
                  </Button>
                </Link>
              </div>
            </div>

          </div>
        </section>
      </div>
    </>
  );
};

export default AboutPage;
import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Instagram, MessageCircle, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import CommissionForm from '@/components/CommissionForm';

const ContactPage = () => {
  const handleWhatsApp = () => {
    const message = 'Hi, I would like to know more about your artwork.';
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/919686858858?text=${encodedMessage}`, '_blank');
  };

  return (
    <>
      <Helmet>
        <title>Contact - A Canvas in Time</title>
        <meta name="description" content="Get in touch with Princy V Thomas for custom commissions, inquiries, or to learn more about available artworks." />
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
              Inquiries
            </motion.h1>
            <div className="w-24 h-[2px] bg-primary mx-auto mb-8 shadow-sm"></div>
            <p className="text-foreground/90 text-lg max-w-2xl mx-auto font-serif italic drop-shadow-sm font-medium bg-background/40 inline-block px-6 py-2 backdrop-blur-sm">
              Interested in commissioning a custom artwork or have questions about available pieces? I would love to hear from you.
            </p>
          </div>
        </header>

        {/* Content Section - Marble Section Background */}
        <section className="marble-bg-section flex-grow py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
              
              <motion.div 
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 1, delay: 0.2 }}
                className="lg:col-span-7"
              >
                <div className="glass-panel p-8 md:p-12">
                  <h2 className="heading-serif text-3xl mb-6 text-foreground tracking-wide">Request a Commission</h2>
                  <p className="text-foreground/80 mb-10 leading-loose font-serif font-medium">
                    Fill out the form below to request a custom artwork. Please provide as much detail as possible about your vision, preferred size, colors, and any specific themes or subjects you have in mind.
                  </p>
                  <CommissionForm />
                </div>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 1, delay: 0.4 }}
                className="lg:col-span-5 flex flex-col gap-10"
              >
                <div className="glass-panel p-8 md:p-10">
                  <h2 className="heading-serif text-3xl mb-6 text-foreground tracking-wide">Direct Contact</h2>
                  <p className="text-foreground/80 mb-10 leading-loose font-serif font-medium">
                    Prefer to reach out directly? Connect with me through WhatsApp or Instagram for quick responses and to see behind-the-scenes content.
                  </p>

                  <div className="space-y-4">
                    <Button
                      variant="outline"
                      className="w-full justify-start h-20 rounded-none border-border/50 bg-card/60 hover:bg-card hover:border-foreground text-foreground transition-all duration-500 group shadow-sm"
                      onClick={handleWhatsApp}
                    >
                      <div className="w-12 h-12 rounded-full bg-background/80 flex items-center justify-center mr-6 group-hover:bg-foreground group-hover:text-background transition-colors duration-500">
                        <MessageCircle className="h-5 w-5" />
                      </div>
                      <div className="text-left">
                        <div className="font-serif text-lg tracking-wide font-medium">WhatsApp</div>
                        <div className="text-xs text-foreground/70 tracking-widest uppercase mt-1">Quick response</div>
                      </div>
                    </Button>

                    <Button
                      variant="outline"
                      className="w-full justify-start h-20 rounded-none border-border/50 bg-card/60 hover:bg-card hover:border-foreground text-foreground transition-all duration-500 group shadow-sm"
                      onClick={() => window.open('https://instagram.com/acanvasintimeart', '_blank')}
                    >
                      <div className="w-12 h-12 rounded-full bg-background/80 flex items-center justify-center mr-6 group-hover:bg-foreground group-hover:text-background transition-colors duration-500">
                        <Instagram className="h-5 w-5" />
                      </div>
                      <div className="text-left">
                        <div className="font-serif text-lg tracking-wide font-medium">Instagram</div>
                        <div className="text-xs text-foreground/70 tracking-widest uppercase mt-1">@acanvasintimeart</div>
                      </div>
                    </Button>

                    <Button
                      variant="outline"
                      className="w-full justify-start h-20 rounded-none border-border/50 bg-card/60 hover:bg-card hover:border-foreground text-foreground transition-all duration-500 group shadow-sm"
                      onClick={() => window.location.href = 'mailto:princy.thomas6389@gmail.com'}
                    >
                      <div className="w-12 h-12 rounded-full bg-background/80 flex items-center justify-center mr-6 group-hover:bg-foreground group-hover:text-background transition-colors duration-500">
                        <Mail className="h-5 w-5" />
                      </div>
                      <div className="text-left">
                        <div className="font-serif text-lg tracking-wide font-medium">Email</div>
                        <div className="text-xs text-foreground/70 tracking-widest uppercase mt-1">princy.thomas6389@gmail.com</div>
                      </div>
                    </Button>
                  </div>
                </div>

                <div className="glass-panel p-8 md:p-10">
                  <h3 className="heading-serif text-xl mb-6 text-foreground tracking-wide">The Process</h3>
                  <div className="w-12 h-[2px] bg-primary mb-8"></div>
                  <ol className="space-y-6 text-sm text-foreground/80 font-serif">
                    <li className="flex gap-4">
                      <span className="text-foreground font-sans font-semibold">01.</span>
                      <span className="leading-relaxed font-medium">Submit your request with details about your vision</span>
                    </li>
                    <li className="flex gap-4">
                      <span className="text-foreground font-sans font-semibold">02.</span>
                      <span className="leading-relaxed font-medium">I'll reach out within 24-48 hours to discuss your ideas</span>
                    </li>
                    <li className="flex gap-4">
                      <span className="text-foreground font-sans font-semibold">03.</span>
                      <span className="leading-relaxed font-medium">We'll finalize the concept, size, and timeline together</span>
                    </li>
                    <li className="flex gap-4">
                      <span className="text-foreground font-sans font-semibold">04.</span>
                      <span className="leading-relaxed font-medium">I'll create your custom artwork and provide regular updates</span>
                    </li>
                    <li className="flex gap-4">
                      <span className="text-foreground font-sans font-semibold">05.</span>
                      <span className="leading-relaxed font-medium">Your finished piece will be carefully packaged and delivered</span>
                    </li>
                  </ol>
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default ContactPage;
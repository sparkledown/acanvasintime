import React from 'react';
import { motion } from 'framer-motion';
import pb from '@/lib/pocketbaseClient';
import { Badge } from '@/components/ui/badge';

const PaintingCard = ({ painting, onClick, isSold = false }) => {
  const imageUrl = painting.image 
    ? pb.files.getUrl(painting, painting.image)
    : 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5';

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      onClick={onClick}
      className="group cursor-pointer"
    >
      <div className="relative overflow-hidden bg-card border border-border p-3 luxury-shadow transition-all duration-500 hover:luxury-shadow-lg hover:-translate-y-2">
        <div className="aspect-[3/4] overflow-hidden relative bg-secondary">
          <img
            src={imageUrl}
            alt={painting.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
        </div>
        
        {isSold && (
          <div className="absolute top-6 right-6">
            <Badge variant="secondary" className="bg-white/90 text-foreground border border-border backdrop-blur-md rounded-none tracking-widest uppercase text-[10px] py-1 px-3 shadow-sm">
              SOLD
            </Badge>
          </div>
        )}
      </div>

      <div className="mt-6 text-center space-y-2">
        <h3 className="heading-serif text-xl text-foreground tracking-wide">{painting.title}</h3>
        <p className="text-sm text-muted-foreground tracking-widest">₹{painting.price?.toLocaleString('en-IN')}</p>
        {painting.dimensions && (
          <p className="text-xs text-muted-foreground/70 tracking-widest uppercase">{painting.dimensions}</p>
        )}
      </div>
    </motion.div>
  );
};

export default PaintingCard;
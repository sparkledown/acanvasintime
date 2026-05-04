import React from 'react';
import { motion } from 'framer-motion';
import pb from '@/lib/pocketbaseClient';

const TestimonialCard = ({ testimonial, index }) => {
  const imageUrl = testimonial.image 
    ? pb.files.getUrl(testimonial, testimonial.image)
    : null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, delay: index * 0.15, ease: "easeOut" }}
      className="bg-card p-10 luxury-shadow border border-border transition-all duration-500 hover:-translate-y-1 hover:border-primary/30 relative group h-full flex flex-col"
    >
      <div className="absolute top-0 left-10 w-8 h-[1px] bg-primary transition-all duration-500 group-hover:w-16"></div>
      
      <div className="flex items-center gap-6 mb-8">
        {imageUrl && (
          <img
            src={imageUrl}
            alt={testimonial.collector_name}
            className="w-16 h-16 rounded-full object-cover border border-border p-1"
          />
        )}
        {!imageUrl && (
          <div className="w-16 h-16 rounded-full bg-secondary border border-border flex items-center justify-center p-1">
            <span className="text-2xl font-serif text-foreground">
              {testimonial.collector_name.charAt(0)}
            </span>
          </div>
        )}
        <div>
          <h4 className="heading-serif text-lg text-foreground tracking-wide">{testimonial.collector_name}</h4>
          <p className="text-xs text-muted-foreground tracking-widest uppercase mt-1">Art Collector</p>
        </div>
      </div>
      <p className="text-sm leading-loose text-muted-foreground italic font-serif flex-grow">
        "{testimonial.testimonial_text}"
      </p>
    </motion.div>
  );
};

export default TestimonialCard;
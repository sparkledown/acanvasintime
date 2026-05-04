import React from 'react';
import { MessageCircle, X } from 'lucide-react';
import pb from '@/lib/pocketbaseClient';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogClose } from '@/components/ui/dialog';
import { sendWhatsAppEnquiry } from '@/utils/WhatsAppHandler';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

const PaintingModal = ({ painting, isOpen, onClose, isSold = false }) => {
  if (!painting) return null;

  const imageUrl = painting.image 
    ? pb.files.getUrl(painting, painting.image)
    : 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5';

  const handleWhatsAppEnquiry = () => {
    sendWhatsAppEnquiry(painting.title);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto p-0 bg-background border border-primary/30 luxury-shadow-lg rounded-none sm:rounded-none">
        
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
          <div className="relative aspect-square lg:aspect-auto bg-black">
            <img
              src={imageUrl}
              alt={painting.title}
              className="w-full h-full object-contain p-8"
            />
          </div>

          <div className="p-10 lg:p-16 flex flex-col bg-card relative">
            <div className="noise-overlay"></div>
            <div className="relative z-10 flex-1 flex flex-col">
              <DialogHeader className="mb-10">
                <DialogTitle className="heading-serif text-4xl text-foreground mb-4 tracking-wide">
                  {painting.title}
                </DialogTitle>
                <p className="text-2xl text-primary tracking-widest">₹{painting.price?.toLocaleString('en-IN')}</p>
              </DialogHeader>

              <div className="space-y-8 flex-1">
                {painting.dimensions && (
                  <div>
                    <h4 className="text-xs text-primary tracking-widest uppercase mb-2">Dimensions</h4>
                    <p className="text-sm text-foreground">{painting.dimensions}</p>
                  </div>
                )}

                {painting.medium && (
                  <div>
                    <h4 className="text-xs text-primary tracking-widest uppercase mb-2">Medium</h4>
                    <p className="text-sm text-foreground">{painting.medium}</p>
                  </div>
                )}

                {painting.category && (
                  <div>
                    <h4 className="text-xs text-primary tracking-widest uppercase mb-2">Category</h4>
                    <p className="text-sm text-foreground">{painting.category}</p>
                  </div>
                )}

                {painting.story && (
                  <div>
                    <h4 className="text-xs text-primary tracking-widest uppercase mb-3">About this piece</h4>
                    <p className="text-sm text-muted-foreground leading-loose">{painting.story}</p>
                  </div>
                )}
              </div>

              <div className="mt-12 pt-8 border-t border-primary/20">
                {!isSold ? (
                  <div className="space-y-4">
                    <TooltipProvider delayDuration={200}>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <span tabIndex={0} className="block cursor-not-allowed">
                            <Button
                              disabled
                              className="w-full h-14 rounded-none bg-primary/50 text-primary-foreground tracking-widest uppercase transition-all duration-300 opacity-50 pointer-events-none"
                            >
                              Buy Now
                            </Button>
                          </span>
                        </TooltipTrigger>
                        <TooltipContent className="bg-card text-foreground border-primary/30">
                          <p>Payment integration coming soon. Please contact us via WhatsApp to purchase.</p>
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                    
                    <Button
                      variant="outline"
                      onClick={handleWhatsAppEnquiry}
                      className="w-full h-14 rounded-none border-primary text-primary hover:bg-primary hover:text-primary-foreground tracking-widest uppercase transition-all duration-500"
                    >
                      <MessageCircle className="h-4 w-4 mr-3" />
                      Enquire on WhatsApp
                    </Button>
                  </div>
                ) : (
                  <div>
                    <div className="bg-primary/5 border border-primary/20 p-6 text-center mb-6">
                      <p className="text-sm text-primary tracking-widest uppercase mb-2">This piece has been sold</p>
                      <p className="text-xs text-muted-foreground font-serif italic">Collected by private buyers</p>
                    </div>
                    <Button
                      variant="outline"
                      onClick={handleWhatsAppEnquiry}
                      className="w-full h-14 rounded-none border-primary text-primary hover:bg-primary hover:text-primary-foreground tracking-widest uppercase transition-all duration-500"
                    >
                      <MessageCircle className="h-4 w-4 mr-3" />
                      Enquire about similar pieces
                    </Button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default PaintingModal;
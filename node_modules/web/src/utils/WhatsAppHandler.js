export const sendWhatsAppEnquiry = (paintingTitle) => {
  const message = `Hi, I am interested in the painting: ${paintingTitle}. Please provide more details.`;
  const encodedMessage = encodeURIComponent(message);
  const whatsappUrl = `https://wa.me/919686858858?text=${encodedMessage}`;
  window.open(whatsappUrl, '_blank');
};

export const sendCustomCommissionEnquiry = () => {
  const message = 'Hi, I would like to discuss a custom commission artwork.';
  const encodedMessage = encodeURIComponent(message);
  const whatsappUrl = `https://wa.me/919686858858?text=${encodedMessage}`;
  window.open(whatsappUrl, '_blank');
};
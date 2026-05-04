import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import pb from '@/lib/pocketbaseClient';
import { toast } from 'sonner';

const CommissionForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    description: '',
    budget: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

const handleSubmit = (e) => {
  e.preventDefault();

  if (!formData.name || !formData.email || !formData.phone || !formData.description) {
    toast.error('Please fill in all required fields', {
      style: { background: '#2A2A2A', color: '#F5F1E8', border: '1px solid #D4AF37' }
    });
    return;
  }

  setIsSubmitting(true);

  try {
    const message = `
🎨 *New Commission Request*

👤 *Name:* ${formData.name}
📧 *Email:* ${formData.email}
📞 *Phone:* ${formData.phone}

📝 *Requirement:*
${formData.description}

💰 *Budget:* ${formData.budget ? `₹${formData.budget}` : 'Not specified'}
    `;

    const encodedMessage = encodeURIComponent(message);

    const phoneNumber = "919686858858"; // no + sign
    const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;

    window.open(whatsappURL, "_blank");

    toast.success('Redirecting to WhatsApp...', {
      style: { background: '#2A2A2A', color: '#D4AF37', border: '1px solid #D4AF37' }
    });

    setFormData({
      name: '',
      email: '',
      phone: '',
      description: '',
      budget: ''
    });

  } catch (error) {
    console.error('Error:', error);
    toast.error('Something went wrong. Please try again.', {
      style: { background: '#2A2A2A', color: '#ff6b6b', border: '1px solid #ff6b6b' }
    });
  } finally {
    setIsSubmitting(false);
  }
};

  const inputClasses = "bg-transparent border-0 border-b border-primary/30 rounded-none px-0 py-3 focus-visible:ring-0 focus-visible:border-primary text-foreground placeholder:text-muted-foreground/50 transition-colors duration-300";

  return (
    <form onSubmit={handleSubmit} className="space-y-8 glass-panel p-8 md:p-12">
      <div>
        <Label htmlFor="name" className="text-xs text-primary tracking-widest uppercase mb-2 block">
          Name *
        </Label>
        <Input
          id="name"
          name="name"
          type="text"
          value={formData.name}
          onChange={handleChange}
          required
          className={inputClasses}
          placeholder="Your full name"
        />
      </div>

      <div>
        <Label htmlFor="email" className="text-xs text-primary tracking-widest uppercase mb-2 block">
          Email *
        </Label>
        <Input
          id="email"
          name="email"
          type="email"
          value={formData.email}
          onChange={handleChange}
          required
          className={inputClasses}
          placeholder="your.email@example.com"
        />
      </div>

      <div>
        <Label htmlFor="phone" className="text-xs text-primary tracking-widest uppercase mb-2 block">
          Phone *
        </Label>
        <Input
          id="phone"
          name="phone"
          type="tel"
          value={formData.phone}
          onChange={handleChange}
          required
          className={inputClasses}
          placeholder="+91 9876543210"
        />
      </div>

      <div>
        <Label htmlFor="description" className="text-xs text-primary tracking-widest uppercase mb-2 block">
          Description of requirement *
        </Label>
        <Textarea
          id="description"
          name="description"
          value={formData.description}
          onChange={handleChange}
          required
          rows={4}
          className={`${inputClasses} resize-none`}
          placeholder="Please describe your vision for the custom artwork..."
        />
      </div>

      <div>
        <Label htmlFor="budget" className="text-xs text-primary tracking-widest uppercase mb-2 block">
          Budget (optional)
        </Label>
        <Input
          id="budget"
          name="budget"
          type="number"
          value={formData.budget}
          onChange={handleChange}
          className={inputClasses}
          placeholder="Enter amount in INR"
        />
      </div>

      <Button
        type="submit"
        disabled={isSubmitting}
        className="w-full h-14 rounded-none bg-primary text-primary-foreground hover:bg-primary/90 tracking-widest uppercase transition-all duration-500 mt-4"
      >
        {isSubmitting ? 'Submitting...' : 'Submit Request'}
      </Button>
    </form>
  );
};

export default CommissionForm;
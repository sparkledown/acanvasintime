import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { useAuth } from '@/contexts/AuthContext.jsx';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || '/admin';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      await login(email, password);
      toast.success('Logged in successfully', {
        style: { background: '#2A2A2A', color: '#D4AF37', border: '1px solid #D4AF37' }
      });
      navigate(from, { replace: true });
    } catch (error) {
      console.error('Login error:', error);
      toast.error('Invalid email or password', {
        style: { background: '#2A2A2A', color: '#ff6b6b', border: '1px solid #ff6b6b' }
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClasses = "bg-transparent border-0 border-b border-primary/30 rounded-none px-0 py-3 focus-visible:ring-0 focus-visible:border-primary text-foreground placeholder:text-muted-foreground/50 transition-colors duration-300";

  return (
    <>
      <Helmet>
        <title>Admin Login - A Canvas in Time</title>
      </Helmet>

      <div className="min-h-screen flex items-center justify-center bg-background relative py-24">
        <div className="noise-overlay"></div>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="w-full max-w-md px-4 relative z-10"
        >
          <div className="glass-panel p-10 md:p-12">
            <div className="text-center mb-10">
              <h1 className="heading-serif text-3xl text-foreground tracking-wide mb-4">Admin Access</h1>
              <div className="w-12 h-[1px] bg-primary mx-auto"></div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-8">
              <div>
                <Label htmlFor="email" className="text-xs text-primary tracking-widest uppercase mb-2 block">
                  Email
                </Label>
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className={inputClasses}
                  placeholder="admin@example.com"
                />
              </div>

              <div>
                <Label htmlFor="password" className="text-xs text-primary tracking-widest uppercase mb-2 block">
                  Password
                </Label>
                <Input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className={inputClasses}
                  placeholder="••••••••"
                />
              </div>

              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full h-14 rounded-none bg-primary text-primary-foreground hover:bg-primary/90 tracking-widest uppercase transition-all duration-500 mt-4"
              >
                {isSubmitting ? 'Authenticating...' : 'Sign In'}
              </Button>
            </form>
          </div>
        </motion.div>
      </div>
    </>
  );
};

export default LoginPage;
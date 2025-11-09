import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '#home', label: '// home' },
    { href: '#expertise', label: '// expertise' },
    { href: '#work', label: '// work' },
    { href: '#experience', label: '// experience' },
    { href: '#contact', label: '// contact' }
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      const offsetTop = (target as HTMLElement).offsetTop - 80;
      window.scrollTo({ top: offsetTop, behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <motion.nav
      className={cn(
        "fixed top-0 w-full z-50 transition-all duration-300",
        isScrolled 
          ? "bg-background/95 backdrop-blur-md border-b border-border shadow-lg" 
          : "bg-background/80 backdrop-blur-sm border-b border-border/50"
      )}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="container">
        <div className="flex justify-between items-center h-16">
          <motion.a
            href="#home"
            className="text-xl font-bold transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={(e) => handleNavClick(e, '#home')}
          >
            <motion.div 
              className="relative inline-flex items-center group"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              {/* Modern Abstract Logo - Line Art Style */}
              <div className="relative inline-flex items-center gap-3">
                {/* Abstract line art symbol */}
                <div className="relative w-8 h-8 flex items-center justify-center">
                  {/* Geometric line composition */}
                  <svg 
                    width="32" 
                    height="32" 
                    viewBox="0 0 32 32" 
                    className="text-primary"
                    style={{ overflow: 'visible' }}
                  >
                    {/* Abstract geometric lines with animation */}
                    <motion.line 
                      x1="4" 
                      y1="4" 
                      x2="28" 
                      y2="4" 
                      stroke="currentColor" 
                      strokeWidth="2" 
                      strokeLinecap="round"
                      className="opacity-80 group-hover:opacity-100 transition-opacity"
                      initial={{ pathLength: 0, opacity: 0 }}
                      animate={{ pathLength: 1, opacity: 0.8 }}
                      transition={{ duration: 0.8, delay: 0.2 }}
                    />
                    <motion.line 
                      x1="4" 
                      y1="4" 
                      x2="4" 
                      y2="28" 
                      stroke="currentColor" 
                      strokeWidth="2" 
                      strokeLinecap="round"
                      className="opacity-80 group-hover:opacity-100 transition-opacity"
                      initial={{ pathLength: 0, opacity: 0 }}
                      animate={{ pathLength: 1, opacity: 0.8 }}
                      transition={{ duration: 0.8, delay: 0.4 }}
                    />
                    <motion.line 
                      x1="28" 
                      y1="4" 
                      x2="28" 
                      y2="16" 
                      stroke="currentColor" 
                      strokeWidth="2" 
                      strokeLinecap="round"
                      className="opacity-60 group-hover:opacity-100 transition-opacity"
                      initial={{ pathLength: 0, opacity: 0 }}
                      animate={{ pathLength: 1, opacity: 0.6 }}
                      transition={{ duration: 0.6, delay: 0.6 }}
                    />
                    <motion.line 
                      x1="4" 
                      y1="28" 
                      x2="20" 
                      y2="28" 
                      stroke="currentColor" 
                      strokeWidth="2" 
                      strokeLinecap="round"
                      className="opacity-60 group-hover:opacity-100 transition-opacity"
                      initial={{ pathLength: 0, opacity: 0 }}
                      animate={{ pathLength: 1, opacity: 0.6 }}
                      transition={{ duration: 0.6, delay: 0.8 }}
                    />
                    {/* Diagonal accent */}
                    <motion.line 
                      x1="20" 
                      y1="12" 
                      x2="28" 
                      y2="20" 
                      stroke="hsl(var(--accent))" 
                      strokeWidth="1.5" 
                      strokeLinecap="round"
                      className="opacity-70 group-hover:opacity-100 transition-opacity"
                      initial={{ pathLength: 0, opacity: 0 }}
                      animate={{ pathLength: 1, opacity: 0.7 }}
                      transition={{ duration: 0.5, delay: 1 }}
                    />
                  </svg>
                </div>
                
                {/* Name - Swiss Style Typography with animation */}
                <motion.div 
                  className="relative"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.5 }}
                >
                  <span
                    className="text-foreground uppercase font-semibold block tracking-widest"
                    style={{
                      fontFamily: "'Inter', -apple-system, sans-serif",
                      fontSize: '0.95rem',
                      letterSpacing: '0.25em',
                      fontWeight: 600,
                      lineHeight: '1.2',
                    }}
                  >
                    CHAITANYA
                  </span>
                </motion.div>
              </div>
            </motion.div>
          </motion.a>
          
          <ul className="hidden md:flex items-center gap-6">
            {navLinks.map((link, index) => (
              <motion.li
                key={link.href}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <motion.a
                  href={link.href}
                  className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors relative group"
                  onClick={(e) => handleNavClick(e, link.href)}
                  whileHover={{ y: -2 }}
                  whileTap={{ y: 0 }}
                >
                  {link.label}
                  <motion.span 
                    className="absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-primary to-accent"
                    initial={{ width: 0 }}
                    whileHover={{ width: '100%' }}
                    transition={{ duration: 0.3 }}
                  />
                </motion.a>
              </motion.li>
            ))}
          </ul>

          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X /> : <Menu />}
          </Button>
        </div>
      </div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-border bg-background/95 backdrop-blur-md"
          >
            <ul className="container py-4 space-y-4">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="block text-foreground/80 hover:text-primary transition-colors"
                    onClick={(e) => handleNavClick(e, link.href)}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;

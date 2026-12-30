import { motion } from 'framer-motion';
import { forwardRef } from 'react';

/**
 * Reusable glassmorphism surface used across pages and panels.
 */
const GlassCard = forwardRef(function GlassCard(
  { as = 'div', children, className = '', hover = true, sheen = false, ...props },
  ref
) {
  const classes = `glass-card ${sheen ? 'glass-sheen' : ''} ${hover ? '' : 'hover:border-[var(--border-glass)]'} ${className}`;
  const Component = motion[as] || motion.div;

  return (
    <Component ref={ref} className={classes} {...props}>
      {children}
    </Component>
  );
});

export default GlassCard;

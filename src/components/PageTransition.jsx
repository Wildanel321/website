import { motion } from 'framer-motion';
import { usePrefersReducedMotion } from '../hooks/useReducedMotion';

export default function PageTransition({ children }) {
  const reducedMotion = usePrefersReducedMotion();

  if (reducedMotion) {
    return <div>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

/**
 * Automatic subtle page transition across all Next.js App Router pages.
 * Keeps browser back/forward snappy with zero blank screens.
 */
export default function Template({ children }: { children: ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

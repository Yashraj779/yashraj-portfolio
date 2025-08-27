"use client";

import { motion } from "framer-motion";

// This is a reusable component for fade-in animations
export default function FadeIn({
  children,
  delay = 0,
}: {
  children: React.ReactNode;
  delay?: number;
}) {
  return (
    <motion.div
      // These are the animation variants
      variants={{
        hidden: { opacity: 0, y: 20 }, // Start hidden and slightly below
        visible: { opacity: 1, y: 0 },   // End visible and at its original position
      }}
      // Set the initial state to hidden
      initial="hidden"
      // Animate to the visible state when the component is in view
      whileInView="visible"
      // Add a delay to the animation
      transition={{ duration: 0.5, delay }}
      // Ensure the animation only runs once
      viewport={{ once: true }}
    >
      {children}
    </motion.div>
  );
}
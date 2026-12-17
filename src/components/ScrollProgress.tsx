import {motion, useScroll, useSpring} from 'motion/react';

export default function ScrollProgress() {
  const {scrollYProgress} = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#2879C8] via-[#75B9ED] to-[#164F91] origin-left z-50 pointer-events-none"
      style={{scaleX}}
    />
  );
}

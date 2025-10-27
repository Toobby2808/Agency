import { motion, useAnimation } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { cloneElement, isValidElement, useEffect } from "react";

const RevealOnScroll = ({ children, delay = 0 }) => {
  const controls = useAnimation();
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  useEffect(() => {
    if (inView) {
      controls.start("visible");
    }
  }, [controls, inView]);

  return (
    <motion.div
      ref={ref}
      variants={{
        hidden: { opacity: 0, y: 40 },
        visible: { opacity: 1, y: 0 },
      }}
      initial="hidden"
      animate={controls}
      transition={{
        duration: 0.8,
        delay,
        ease: "easeOut",
      }}
    >
      {isValidElement(children) ? cloneElement(children, { inView }) : children}
    </motion.div>
  );
};

export default RevealOnScroll;

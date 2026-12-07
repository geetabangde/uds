import { motion } from 'framer-motion'

const variants = {
    initial: { opacity: 0, y: 30 },
    animate: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
    },
    exit: {
        opacity: 0,
        y: -20,
        transition: { duration: 0.3, ease: 'easeIn' },
    },
}

export default function PageTransition({ children, noSlide = false }) {
    const activeVariants = noSlide
        ? {
            initial: { opacity: 1, y: 0 },
            animate: {
                opacity: 1,
                y: 0,
            },
            exit: variants.exit,
        }
        : variants

    return (
        <motion.div
            variants={activeVariants}
            initial={noSlide ? false : 'initial'}
            animate="animate"
            exit="exit"
        >
            {children}
        </motion.div>
    )
}

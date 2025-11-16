export const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

export const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { type: 'spring', stiffness: 100 }
  },
  exit: {
    opacity: 0,
    x: -30,
    transition: { duration: 0.2 }
  }
};

export const cardHover = {
  scale: 1.01,
  boxShadow: "0px 10px 20px rgba(52, 91, 135, 0.15)",
  transition: { type: "spring", stiffness: 250 }
};

export const modalOverlayVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
  exit: { opacity: 0 }
};

export const modalVariants = {
  hidden: { opacity: 0, y: -50, scale: 0.9 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { type: 'spring', stiffness: 300, damping: 20 } },
  exit: { opacity: 0, y: -50, scale: 0.9, transition: { duration: 0.2 } }
};

export const actionHover = {
  scale: 1.00,
  backgroundColor: '#E8DFCA',
  boxShadow: "0px 10px 20px rgba(52, 91, 135, 0.15)",
  transition: { type: "spring", stiffness: 250 }
}
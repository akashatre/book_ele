// Rating Modal Component 
import { modalOverlayVariants, modalVariants } from "./Animation";
import { motion } from "framer-motion";
import { Star, X } from "lucide-react";
import { useState } from "react";
const RatingModal = ({ booking, onClose, onSubmit }) => {
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);

  const handleSubmit = () => {
    onSubmit(booking.id, rating);
    onClose();
  };

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50"
      variants={modalOverlayVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      onClick={onClose}
    >
      <motion.div
        className="bg-white rounded-xl shadow-2xl w-full max-w-md m-4"
        variants={modalVariants}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center p-5 border-b border-[#CBDCEB]">
          <h3 className="text-xl font-bold text-[#345B87]">Rate Your Service</h3>
          <motion.button 
            onClick={onClose} 
            className="text-[#6D94C5] hover:text-[#345B87]"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <X size={24} />
          </motion.button>
        </div>
        <div className="p-6 text-center">
          <p className="text-lg text-[#4C5A69]">How was your service with</p>
          <h4 className="text-2xl font-semibold text-[#345B87] mt-1">{booking.electrician}?</h4>
          
          {/* Star Rating */}
          <div className="flex justify-center gap-2 my-6">
            {[1, 2, 3, 4, 5].map((star) => (
              <motion.div
                key={star}
                className="cursor-pointer"
                onMouseEnter={() => setHoverRating(star)}
                onMouseLeave={() => setHoverRating(0)}
                onClick={() => setRating(star)}
                whileHover={{ scale: 1.2, y: -5 }}
                whileTap={{ scale: 0.9 }}
              >
                <Star
                  size={40}
                  className={`transition-colors ${
                    (hoverRating || rating) >= star
                      ? "text-yellow-400"
                      : "text-gray-300"
                  }`}
                  fill="currentColor"
                  strokeWidth={0}
                />
              </motion.div>
            ))}
          </div>

          <motion.button
            onClick={handleSubmit}
            disabled={rating === 0}
            className="w-full py-3 bg-[#6D94C5] text-white rounded-lg font-semibold hover:bg-[#345B87] transition disabled:bg-gray-300"
            whileHover={{ scale: rating > 0 ? 1.03 : 1 }}
            whileTap={{ scale: rating > 0 ? 0.98 : 1 }}
          >
            Submit Rating
          </motion.button>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default RatingModal;
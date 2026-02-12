'use client';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import { useEffect, useState, memo } from 'react';

// שימוש ב-memo מבטיח שהקומפוננטה לא תשתנה אלא אם ה-Props שלה ישתנו
const HeartsBackground = memo(function HeartsBackground() {
  const [hearts, setHearts] = useState<{ id: number; left: string; delay: number; duration: number }[]>([]);

  useEffect(() => {
    // יוצרים את הלבבות רק פעם אחת בטעינה הראשונה
    const newHearts = Array.from({ length: 25 }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      delay: Math.random() * 5,
      duration: Math.random() * 10 + 10 
    }));
    setHearts(newHearts);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {hearts.map((heart) => (
        <motion.div
          key={heart.id}
          initial={{ y: '110vh', opacity: 0, scale: 0.5 }}
          animate={{ 
            y: '-10vh', 
            opacity: [0, 0.8, 0],
            scale: [0.5, 1, 0.5],
            x: ['-20px', '20px', '-20px']
          }}
          transition={{
            duration: heart.duration,
            delay: heart.delay,
            repeat: Infinity,
            ease: "linear"
          }}
          style={{ left: heart.left, position: 'absolute' }}
        >
          <Heart fill="currentColor" className="text-pink-300/20 w-6 h-6 sm:w-10 sm:h-10 blur-[1px]" />
        </motion.div>
      ))}
    </div>
  );
});

export default HeartsBackground;
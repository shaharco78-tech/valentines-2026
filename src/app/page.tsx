'use client';
import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Music, Play, RefreshCw, MapPin } from 'lucide-react';
import HeartsBackground from '@/components/HeartsBackground';
import TimeCounter from '@/components/TimeCounter';

const slides = [
  { id: 1, content: "רציתי להכין לך משהו ליום הזה, שנזכר בכל מה שעברנו עד עכשיו", image: "/1.jpeg", color: "bg-pink-500" },
  { id: 2, title: "אנחנו כבר 8 חודשים יחד", content: "וכל יום מרגיש כמו דייט ראשון", image: "/2.jpeg", color: "bg-blue-500" },
  { id: 3, image: "/3.jpeg", color: "bg-red-500" },
  { id: 4, title: "זוכרת את זה?", content: "אחד הרגעים האהובים עליי", image: "/4.jpeg", color: "bg-pink-600" },
  { id: 5, image: "/5.jpeg", color: "bg-orange-500" },
  { id: 6, title: "שלא נפסיק לחייך, לצחוק ולעשות את השטויות שלנו", content: "", image: "/6.jpeg", color: "bg-rose-600" },
  { id: 7, title: "אני תמיד אהיה שם בשבילך", content: "", image: "/7.jpeg", color: "bg-pink-500" },
  { id: 8, title: "את הסיבה שלי לקום בבוקר, את האור שיש לי בחיים", image: "/8.jpeg", color: "bg-red-400" },
  { id: 9, title: "מבט אחד וזהו", content: "היה מספיק כדי להבין שאת האישה שלי", image: "/9.jpeg", color: "bg-blue-600" },
  { id: 10, title: "החיוך שלך", content: "זה הדבר הכי יפה בעולם אני מת עליו", image: "/10.jpeg", color: "bg-pink-700" },
  { id: 11,  image: "/11.jpeg", color: "bg-gradient-to-br from-pink-600 to-red-600" },
  { id: 12, title: "היום שלך", content: "מספריקה הגיבורה", image: "/12.jpeg", color: "bg-gradient-to-br from-blue-500 to-purple-500" },
  { id: 13, title: "טוג טוג וטור טור", content: "", image: "/13.jpeg", color: "bg-gradient-to-br from-blue-500 to-purple-500" },
  { id: 14, title: "הכנסת אליי כל כך הרבה חיים שלא ידעתי שחסר לי בכלל", image: "/14.jpeg", color: "bg-gradient-to-br from-blue-500 to-purple-500" },
  { id: 15, title: "היום שלנו", content: "אני מת עלייך!!!", image: "/15.jpeg", color: "bg-gradient-to-br from-blue-500 to-purple-500" },
  { id: 16, title: "ונסיים בקצת בינקי", image: "/16.jpeg", color: "bg-gradient-to-br from-blue-500 to-purple-500" },
  { id: 17, title: "סתאםםם נראלך", image: "/17.jpeg", color: "bg-gradient-to-br from-blue-500 to-purple-500" },
  { id: 18, title: "אני כל כך אוהב אותך", image: "/18.jpeg", color: "bg-gradient-to-br from-blue-500 to-purple-500" },
  { id: 19, title: "יום אהבה שמח טוגילה שלי, את כל חיי לתמיד", image: "/19.jpeg", color: "bg-gradient-to-br from-blue-500 to-purple-500" },
];

export default function ValentineApp() {
  const [started, setStarted] = useState(false);
  const [step, setStep] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    slides.forEach(s => { const img = new Image(); img.src = s.image; });
  }, []);

  const startExperience = () => {
    setStarted(true);
    setTimeout(() => {
      if (audioRef.current) {
        audioRef.current.play().catch(console.error);
      }
    }, 50);
  };

  return (
    // הרקע הכללי נשאר סטטי כדי שהלבבות לא יאותחלו
    <main className={`h-screen w-full relative overflow-hidden transition-colors duration-1000 ${started ? slides[step].color : 'bg-pink-100'}`}>
      
      {/* הלבבות נמצאים כאן - מחוץ לכל key משתנה */}
      <HeartsBackground />
      
      <audio ref={audioRef} src="/music.mp3" loop preload="auto" />

      <AnimatePresence mode="wait">
        {!started ? (
          <motion.div 
            key="start"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="absolute inset-0 z-50 flex items-center justify-center p-6"
          >
            <div className="bg-white/10 backdrop-blur-xl p-10 rounded-3xl shadow-2xl border border-white/20 text-center">
              <Heart fill="#ec4899" className="text-pink-500 w-16 h-16 mb-6 mx-auto animate-bounce" />
              <h1 className="text-3xl font-bold text-white mb-2">היי חיים שלי...</h1>
              <button onClick={startExperience} className="mt-8 bg-white text-pink-500 px-10 py-4 rounded-full font-bold shadow-lg">
                בואי נתחיל
              </button>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key={step} // רק התוכן הזה מתחלף ומרצד
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            onClick={() => setStep((prev) => (prev + 1) % slides.length)}
            className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center cursor-pointer"
          >
            {/* Progress Bar */}
            <div className="absolute top-6 flex gap-1 w-full px-4 max-w-md">
              {slides.map((_, i) => (
                <div key={i} className={`h-1 flex-1 rounded-full ${i === step ? 'bg-white' : 'bg-white/30'}`} />
              ))}
            </div>

            <div className="relative w-full max-w-sm aspect-[4/5] mb-8 rounded-3xl overflow-hidden shadow-2xl border-4 border-white/20">
              <img src={slides[step].image} alt="Memory" className="w-full h-full object-cover" />
            </div>

            <h1 className="text-4xl font-bold text-white mb-3 drop-shadow-lg">{slides[step].title}</h1>
            {slides[step].id === 2 ? <TimeCounter /> : <p className="text-xl text-white/95 font-medium max-w-xs">{slides[step].content}</p>}

            <div className="absolute bottom-10 flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full backdrop-blur-md text-white/90">
              <Music size={14} className="animate-pulse" />
              <span className="text-xs font-bold uppercase tracking-widest">עכשיו מתנגן: השיר שלנו</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
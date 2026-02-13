'use client';
import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Music, Play, RefreshCw, MapPin } from 'lucide-react';
import HeartsBackground from '@/components/HeartsBackground';
import TimeCounter from '@/components/TimeCounter';

const slides = [
  { id: 1, content: "רציתי להכין לך משהו ליום הזה, שנזכר בכל מה שעברנו עד עכשיו", image: "/1.jpeg", color: "bg-gradient-to-br from-pink-500 to-rose-500" },
  { id: 2, title: "אנחנו כבר (כמעט) 8 חודשים יחד", content: "וכל יום מרגיש כמו דייט ראשון", image: "/2.jpeg", color: "bg-gradient-to-br from-blue-500 to-cyan-500" },
  { id: 3, title: "ואני נהנה מכל שניה ושניה איתך", image: "/3.jpeg", color: "bg-gradient-to-br from-red-500 to-pink-600" },
  { id: 4, title: "את משמחת אותי כל הזמן ", content: "ואני מקווה שגם אני אותך ", image: "/4.jpeg", color: "bg-gradient-to-br from-pink-600 to-purple-600" },
  { id: 5, title: "את זורמת עם השטויות שלי ", content: "ודואגת להרים אותי למעלה כל הזמן ", image: "/5.jpeg", color: "bg-gradient-to-br from-orange-400 to-red-500" },
  { id: 6, title: "את משמחת אותי ומצחיקה אותי כמעט כל הזמן", content: "", image: "/6.jpeg", color: "bg-gradient-to-br from-rose-500 to-red-600" },
  { id: 7, title: "ואני מקווה שגם אני אותך", content: "", image: "/7.jpeg", color: "bg-gradient-to-br from-pink-500 to-rose-400" },
  { id: 8, title: "את הסיבה שלי לקום בבוקר, את האור שיש לי בחיים", image: "/8.jpeg", color: "bg-gradient-to-br from-red-400 to-pink-500" },
  { id: 9, title: "את מזכירה לי כמה היה חסר לי בחיים, בלעדייך הכל משעמם ומונוטוני", image: "/9.jpeg", color: "bg-gradient-to-br from-blue-600 to-indigo-600" },
  { id: 10, title: "החיוך שלך זה הדבר הכי יפה בעולם", content: " ואני מת עליו", image: "/10.jpeg", color: "bg-gradient-to-br from-pink-600 to-rose-700" },
  { id: 11, title: "את משוויצה בי ומראה אותי לכל העולם", image: "/11.jpeg", color: "bg-gradient-to-br from-pink-600 to-red-600" },
  { id: 12, title: "למרות שבכלל את מרכז כל העולם וצריך להעריץ אותך ולתלות דגלים שלך בכל מקום ", content: "מספריקה הגיבורה", image: "/12.jpeg", color: "bg-gradient-to-br from-blue-500 to-purple-500" },
  { id: 13, title: "הלב שלך טהור ואת בן אדם שכל כולו הוא רק טוב, אהבה נתינה ודאגה ", content: "בעיקר לקקי של טור טור", image: "/13.jpeg", color: "bg-gradient-to-br from-cyan-500 to-blue-500" },
  { id: 14, title: "הכנסת אליי כל כך הרבה חיים שלא ידעתי שחסר לי בכלל", content: "ואני מקווה שגם אני לשלך", image: "/14.jpeg", color: "bg-gradient-to-br from-purple-500 to-pink-500" },
  { id: 15, title: "היום שלנו", content: "אני מת עלייך!!!", image: "/15.jpeg", color: "bg-gradient-to-br from-pink-500 to-rose-500" },
  { id: 16, title: "ונסיים בקצת בינקי", image: "/16.jpeg", color: "bg-gradient-to-br from-indigo-500 to-purple-500" },
  { id: 17, title: "סתאםםם נראלך", image: "/17.jpeg", color: "bg-gradient-to-br from-rose-500 to-red-500" },
  { id: 18, title: "אני כל כך אוהב אותך", image: "/18.jpeg", color: "bg-gradient-to-br from-red-500 to-pink-600" },
  { id: 19, title: "יום אהבה שמח טוגילה שלי, את כל חיי לתמיד", content: "מקווה שאהבת", image: "/19.jpeg", color: "bg-gradient-to-br from-blue-500 to-purple-500", wazeUrl: "https://www.waze.com/en-GB/live-map/directions?q=Loulou%2C+קיבוץ+עמיר&navigate=yes&to=ll.33.1777261%2C35.6198305" },
];

export default function ValentineApp() {
  const [started, setStarted] = useState(false);
  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState(0);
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

  const handleNext = () => {
    setDirection(1);
    setStep((prev) => (prev + 1) % slides.length);
  };

  const handlePrev = () => {
    setDirection(-1);
    setStep((prev) => (prev === 0 ? 0 : prev - 1));
  };

  const backgroundVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? '100%' : '-100%',
      opacity: 1,
      zIndex: 1
    }),
    center: {
      zIndex: 2,
      x: 0,
      opacity: 1
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? '100%' : '-100%',
      opacity: 1
    })
  };

  const contentVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? '100%' : '-100%',
      opacity: 1,
      zIndex: 21
    }),
    center: {
      zIndex: 22,
      x: 0,
      opacity: 1
    },
    exit: (direction: number) => ({
      zIndex: 20,
      x: direction < 0 ? '100%' : '-100%',
      opacity: 1
    })
  };

  return (
    // הרקע הכללי נשאר סטטי כדי שהלבבות לא יאותחלו
    <main className="h-screen w-full relative overflow-hidden bg-pink-100">

      {/* Layer 1: Backgrounds (Sliding) */}
      <AnimatePresence custom={direction} initial={false}>
        <motion.div
          key={started ? step : 'start-bg'}
          custom={direction}
          variants={backgroundVariants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{
            x: { type: "spring", stiffness: 300, damping: 30 },
            opacity: { duration: 0.2 }
          }}
          className={`absolute inset-0 z-0 ${started ? slides[step].color : 'bg-pink-100'}`}
        />
      </AnimatePresence>

      {/* Layer 2: Hearts (Persistent, z-10) */}
      <HeartsBackground />

      <audio ref={audioRef} src="/music.mp3" loop preload="auto" />

      {/* Progress Bar (z-50) */}
      {started && (
        <div className="absolute top-6 left-0 right-0 max-w-md mx-auto z-50 flex gap-1 px-4">
          {slides.map((_, i) => (
            <div key={i} className={`h-1 flex-1 rounded-full transition-colors duration-300 ${i === step ? 'bg-white' : 'bg-white/30'}`} />
          ))}
        </div>
      )}

      {/* Layer 3: Content (Sliding, z-20) */}
      <AnimatePresence custom={direction}>
        {!started ? (
          <motion.div
            key="start-content"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="absolute inset-0 z-20 flex items-center justify-center p-6"
          >
            <div className="bg-white/10 backdrop-blur-xl p-10 rounded-3xl shadow-2xl border border-white/20 text-center">
              <Heart fill="#ec4899" className="text-pink-500 w-16 h-16 mb-6 mx-auto animate-bounce" />
              <h1 className="text-3xl font-bold text-pink-500 mb-2">יום אהבה שמח אהבת חיי</h1>
              <button onClick={startExperience} className="mt-8 bg-pink-500 text-white px-10 py-4 rounded-full font-bold shadow-lg hover:bg-pink-600 transition-colors">
                תלחצי פה
              </button>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key={step}
            custom={direction}
            variants={contentVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              x: { type: "spring", stiffness: 300, damping: 30 },
              opacity: { duration: 0.2 }
            }}
            className="absolute inset-0 z-20 flex flex-col items-center p-6 pt-24 pb-8 text-center min-h-screen"
          >

            {/* Navigation Click Layers */}
            <div className="absolute inset-0 z-10 flex">
              <div
                className="w-1/2 h-full"
                onClick={(e) => { e.stopPropagation(); handlePrev(); }}
              />
              <div
                className="w-1/2 h-full"
                onClick={(e) => { e.stopPropagation(); handleNext(); }}
              />
            </div>

            {/* Content Container */}
            <div className="relative z-20 pointer-events-none w-full max-w-md flex flex-col items-center h-full">
              <div className="relative w-full max-w-sm aspect-[4/5] mb-8 rounded-3xl overflow-hidden shadow-2xl border-4 border-white/20">
                <img src={slides[step].image} alt="Memory" className="w-full h-full object-cover" />
              </div>

              <h1 className="text-4xl font-bold text-white mb-3 drop-shadow-lg">{slides[step].title}</h1>
              {slides[step].id === 2 ? <TimeCounter /> : <p className="text-xl text-white/95 font-medium max-w-xs">{slides[step].content}</p>}

              <div className="mt-auto flex flex-col items-center gap-4 mb-4 pointer-events-auto z-50 w-full">
                {slides[step].wazeUrl && (
                  <a
                    href={slides[step].wazeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-full font-bold shadow-lg transition-transform hover:scale-105"
                  >
                    <MapPin size={20} />
                    יאללה למסעדהההה
                  </a>
                )}

                <div className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full backdrop-blur-md text-white/90">
                  <Music size={14} className="animate-pulse" />
                  <span className="text-xs font-bold uppercase tracking-widest">עכשיו מתנגן: השיר שלנו</span>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
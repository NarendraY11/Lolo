import { motion, useScroll, useTransform } from 'motion/react';
import { Heart, Stars, Sparkles, ArrowDown } from 'lucide-react';
import { FloatingHearts } from './components/FloatingHearts';
import { ReasonsToLove } from './components/ReasonsToLove';
import { LoveTimeline } from './components/LoveTimeline';
import { PhotoGallery } from './components/PhotoGallery';
import { CursorTrail } from './components/CursorTrail';
import { BackgroundMusic } from './components/BackgroundMusic';
import { HeartExplosion } from './components/HeartExplosion';

export default function App() {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 1000], [0, 300]);
  const y2 = useTransform(scrollY, [0, 1000], [0, -200]);

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-zinc-800 font-sans selection:bg-rose-200 selection:text-rose-900 overflow-x-hidden">
      <HeartExplosion />
      <CursorTrail />
      <FloatingHearts />
      <BackgroundMusic />
      
      {/* Ambient Background Gradients */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <motion.div 
          style={{ y: y1 }}
          className="absolute top-[-20%] right-[-10%] w-[40vw] h-[40vw] rounded-full bg-rose-200/30 blur-[120px]" 
        />
        <motion.div 
          style={{ y: y2 }}
          className="absolute bottom-[-10%] left-[-10%] w-[30vw] h-[30vw] rounded-full bg-pink-200/20 blur-[100px]" 
        />
      </div>

      {/* Hero Section */}
      <header className="relative z-10 min-h-screen flex flex-col items-center justify-center text-center px-4 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mb-8"
        >
          <div className="inline-flex items-center justify-center px-4 py-1.5 rounded-full bg-white/60 backdrop-blur-md border border-rose-100 shadow-sm mb-6">
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-rose-900/70">For My Sweetheart</span>
          </div>
        </motion.div>

        <motion.h1
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.1,
                delayChildren: 0.3,
              },
            },
          }}
          className="font-serif text-8xl md:text-[10rem] leading-[0.9] text-rose-950 mb-8 tracking-tight"
        >
          {['L', 'o', 'l', 'o'].map((letter, index) => (
            <motion.span
              key={index}
              className="inline-block origin-bottom"
              variants={{
                hidden: { opacity: 0, y: 100, rotate: 15, scale: 0.5 },
                visible: { 
                  opacity: 1, 
                  y: 0, 
                  rotate: 0,
                  scale: 1,
                  transition: { 
                    type: "spring",
                    damping: 10,
                    stiffness: 80,
                    duration: 1
                  } 
                },
              }}
            >
              {letter}
            </motion.span>
          ))}
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="relative max-w-2xl mx-auto"
        >
          <p className="font-sans font-light text-xl md:text-2xl text-zinc-600 leading-relaxed">
            "Tere saath bitaya hua har pal meri zindagi ka sabse haseen hissa hai."
          </p>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 1 }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2"
        >
          <div className="flex flex-col items-center gap-3 text-rose-300/80">
            <span className="text-[10px] uppercase tracking-[0.3em]">Scroll</span>
            <motion.div 
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            >
              <ArrowDown className="w-5 h-5" />
            </motion.div>
          </div>
        </motion.div>
      </header>

      {/* Main Content - The Letter */}
      <main className="relative z-10 px-4 pb-32 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="bg-white/70 backdrop-blur-2xl rounded-[2.5rem] shadow-[0_20px_60px_-15px_rgba(225,29,72,0.1)] border border-white/60 p-8 md:p-16 lg:p-24 relative overflow-hidden mb-32"
        >
          {/* Subtle Grain Texture Overlay */}
          <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
          
          <motion.div 
            className="relative prose prose-rose prose-lg md:prose-xl max-w-none font-serif text-zinc-700 leading-loose"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-10%" }}
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: {
                  staggerChildren: 0.15,
                  delayChildren: 0.2
                }
              }
            }}
          >
            <motion.p 
              variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } } }}
              className="font-handwriting text-5xl text-rose-500 mb-12"
            >
              Lolo meri pyaari jaan,
            </motion.p>

            <motion.p variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } } }}>
              Aapke saath bitaya hua har pal mere liye anmol hai. Sach kahun toh meri zindagi ke sabse khoobsurat lamhe wahi hote hain jab aap mere saath hoti hain. Aapki muskurahat ka asar mere dil par itna gehra hai ki use shabdon mein bayan karna mushkil hai. Jab aap hasta hain, toh lagta hai jaise meri poori duniya roshan ho gayi ho.
            </motion.p>

            <motion.p variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } } }}>
              Aapka naam mere honton par aate hi dil ko sukoon milta hai. Aapka pyaar se baat karna, halka sa sharmaana, nakhre dikhana — yeh sab meri zindagi ko rangon se bhar deta hai. Aapki har choti si baat mere liye khaas hai.
            </motion.p>

            <motion.div 
              variants={{ hidden: { opacity: 0, scale: 0.95 }, visible: { opacity: 1, scale: 1, transition: { duration: 0.8, ease: "easeOut" } } }}
              className="my-16 -mx-8 md:-mx-24 bg-rose-50/50 py-12 px-8 md:px-24 flex flex-col items-center gap-12 group"
            >
               <div className="flex-1 text-center">
                 <p className="italic text-2xl text-rose-900/80 m-0 font-serif leading-relaxed">
                   "Friday ko jab hum movie dekhne gaye the… sach kahun toh meri nazar aapse hat hi nahi rahi thi. Aap simple si dress mein bhi itni graceful, itni stunning lag rahi thi ki main bas aapko dekh kar hi khush ho raha tha. Us din mujhe phir se ehsaas hua ki main kitna lucky hoon. Aap sirf meri pasand nahi hain… aap meri kismat ka sabse khoobsurat hissa hain."
                 </p>
               </div>
            </motion.div>

            <motion.div variants={{ hidden: { opacity: 0, scaleX: 0 }, visible: { opacity: 1, scaleX: 1, transition: { duration: 1, ease: "easeOut" } } }} className="h-px w-full bg-gradient-to-r from-transparent via-rose-200 to-transparent my-12" />

            <motion.p variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } } }} className="font-medium text-rose-900 text-2xl mt-8">
              Lekin jaan, ek baat jo mujhe andar se pareshan kar deti hai — jab main aapko takleef mein dekhta hoon.
            </motion.p>
            
            <motion.p variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } } }}>
              Jab aapko chakkar aate hain, jab kamar mein dard hota hai, jab naak se khoon aata hai… mera dil sach mein ghabra jaata hai. Aap subah se raat tak itni mehnat karti hain, padhai karti hain, sabka khayal rakhti hain… lekin khud ka dhyaan nahi rakhti.
            </motion.p>

            <motion.div 
              variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } } }}
              className="bg-rose-50 p-8 rounded-2xl border border-rose-100 my-12 flex gap-6 items-start shadow-sm"
            >
              <Heart className="w-8 h-8 shrink-0 fill-rose-400 text-rose-500 mt-1" />
              <p className="text-lg m-0 text-rose-900/90 font-sans leading-relaxed">
                Please meri jaan, apni health ko ignore mat kijiye. Regular BP check karwa lijiye. Ek baar doctor ko zaroor dikha dijiye. Main sirf itna chahta hoon ki aap healthy rahen, khush rahen, aur hamesha muskurati rahen. Aapki family bhi khush rahe — aur main bhi sukoon se rahun yeh jaankar ki aap bilkul theek hain.
              </p>
            </motion.div>

            <motion.p variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } } }}>
              Aap meri zindagi ka sirf ek hissa nahi… aap meri zindagi ki sabse khoobsurat wajah hain. Main aapse sirf pyaar nahi karta, main aapki izzat karta hoon, aapko samajhta hoon, aur har haal mein aapke saath khada hoon.
            </motion.p>

            <motion.p variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } } }} className="text-2xl font-medium text-center mt-12 mb-8 font-serif italic text-rose-900">
              I love you deeply, sincerely, aur hamesha.
            </motion.p>

            <motion.div 
              variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 1, ease: "easeOut" } } }}
              className="text-center mt-20"
            >
              <p className="font-sans text-sm tracking-[0.2em] uppercase text-rose-400 mb-6">
                Hamesha aapka
              </p>
              <div className="font-handwriting text-5xl md:text-6xl text-rose-600">
                <p>Tera pyaara,</p>
                <p className="mt-4">Nobita ❤️</p>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Interactive Sections */}
        <div className="space-y-32">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <ReasonsToLove />
          </motion.div>
          
          {/* <LoveTimeline /> */}
          
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <PhotoGallery />
          </motion.div>
        </div>

        {/* Footer / Signature Area */}
        <footer className="mt-40 pb-10 text-center">
           <div className="inline-flex items-center justify-center gap-3 text-rose-300 opacity-80 text-xs tracking-[0.3em] uppercase">
             <Stars className="w-3 h-3" />
             <span>Forever & Always</span>
             <Stars className="w-3 h-3" />
           </div>
        </footer>
      </main>
    </div>
  );
}

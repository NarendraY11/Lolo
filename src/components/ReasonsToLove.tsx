import { motion } from 'motion/react';
import { Heart, Smile, Music, Sun, Shield, Coffee, Star, Anchor, Globe, Sparkles, Feather, Gem, Zap, Moon, Award, CloudRain, BookOpen, Clock, Gift, Flame } from 'lucide-react';

const reasons = [
  {
    icon: Smile,
    title: "Your Infectious Smile",
    description: "Jab tu hasta hai na, toh lagta hai jaise meri poori duniya roshan ho gayi.",
  },
  {
    icon: Music,
    title: "The Way You Speak",
    description: "Teri awaaz, tera 'hmm', tera nakhre se baat karna — sab mere dil mein bas chuka hai.",
  },
  {
    icon: Heart,
    title: "Your Gentle Understanding",
    description: "Tera pyaar se samjhana makes everything better.",
  },
  {
    icon: Sparkles,
    title: "Stunning Simplicity",
    description: "Simple si dress mein bhi tu itni stunning lagti hai ki nazrein nahi hatti.",
  },
  {
    icon: Shield,
    title: "Your Strength",
    description: "Tu bahar se strong dikhti hai, aur andar se bhi fighter hai.",
  },
  {
    icon: Sun,
    title: "Your Caring Nature",
    description: "Subah se raat tak sabka khayal rakhti hai, tu sach mein amazing hai.",
  },
  {
    icon: Coffee,
    title: "My Peace",
    description: "Tu meri sukoon ki jagah hai. With you, everything feels right.",
  },
  {
    icon: Anchor,
    title: "My Habit",
    description: "Tu meri aadat hai. I can't imagine a day without you.",
  },
  {
    icon: Globe,
    title: "My World",
    description: "Tu sirf meri girlfriend nahi, tu meri poori duniya hai.",
  },
  {
    icon: Star,
    title: "My Destiny",
    description: "Meri kismat perfect hai, kyunki usne mujhe tu di.",
  },
  {
    icon: Feather,
    title: "Your Name",
    description: "Aapka naam mere honton par aate hi dil ko sukoon milta hai.",
  },
  {
    icon: Gem,
    title: "Your Grace",
    description: "Simple si dress mein bhi aap itni graceful aur stunning lagti hain.",
  },
  {
    icon: Zap,
    title: "Your Dedication",
    description: "Aapki mehnat aur lagan, subah se raat tak, mujhe inspire karti hai.",
  },
  {
    icon: Moon,
    title: "Your Shyness",
    description: "Aapka halka sa sharmaana mere dil mein bas jaata hai.",
  },
  {
    icon: Award,
    title: "My Respect",
    description: "Pyaar ke saath saath, main aapki dil se izzat karta hoon.",
  },
  {
    icon: CloudRain,
    title: "Your Resilience",
    description: "Mushkil waqt mein bhi aapka hausla kabhi nahi toot-ta.",
  },
  {
    icon: BookOpen,
    title: "Your Wisdom",
    description: "Aapki baatein aur samajhdaari mujhe hamesha sahi raah dikhati hain.",
  },
  {
    icon: Clock,
    title: "Every Moment",
    description: "Aapke saath bitaya hua har pal mere liye anmol khazana hai.",
  },
  {
    icon: Gift,
    title: "My Greatest Gift",
    description: "Aap meri zindagi ka sabse khoobsurat tohfa hain.",
  },
  {
    icon: Flame,
    title: "My Inspiration",
    description: "Aap mujhe ek behtar insaan banne ke liye inspire karti hain.",
  },
];

export function ReasonsToLove() {
  return (
    <section className="py-20 px-4 max-w-6xl mx-auto">
      <motion.div
        initial={{ opacity: 0, filter: "blur(10px)" }}
        whileInView={{ opacity: 1, filter: "blur(0px)" }}
        viewport={{ once: true, margin: "-10%" }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="text-center mb-20"
      >
        <h2 className="font-serif text-5xl md:text-6xl text-rose-950 mb-6 tracking-tight">Why I Love You</h2>
        <div className="h-1 w-20 bg-rose-300 mx-auto rounded-full mb-6" />
        <p className="font-sans text-zinc-500 uppercase tracking-widest text-sm">Ten million reasons, but here are a few...</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {reasons.map((reason, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.05, duration: 0.5 }}
            whileHover={{ y: -5 }}
            className="group bg-white p-8 rounded-2xl border border-zinc-100 shadow-[0_4px_20px_-10px_rgba(0,0,0,0.05)] hover:shadow-[0_20px_40px_-15px_rgba(225,29,72,0.1)] transition-all duration-500 cursor-default"
          >
            <div className="flex flex-col gap-4">
              <div className="w-12 h-12 rounded-xl bg-rose-50 flex items-center justify-center text-rose-500 group-hover:bg-rose-500 group-hover:text-white transition-colors duration-500">
                <reason.icon size={20} strokeWidth={1.5} />
              </div>
              <div>
                <h3 className="font-serif text-xl font-medium text-zinc-900 mb-2">{reason.title}</h3>
                <p className="text-zinc-500 leading-relaxed font-sans text-sm">
                  {reason.description}
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

import { motion } from 'motion/react';
import { Calendar, MapPin, Camera, Star } from 'lucide-react';

const timelineEvents = [
  {
    year: "The Beginning",
    title: "First Meeting",
    description: "The moment our paths crossed and destiny played its part. I didn't know then that you would become my everything.",
    icon: MapPin,
  },
  {
    year: "The Spark",
    title: "First Date",
    description: "That magical time we spent together. Nervous smiles, endless talks, and the realization that this was something special.",
    icon: Calendar,
  },
  {
    year: "The Journey",
    title: "Special Memories",
    description: "From movie nights to quiet moments, every second with you is a treasure I keep safe in my heart.",
    icon: Camera,
  },
  {
    year: "The Future",
    title: "Future Dreams",
    description: "Growing old together, supporting each other's dreams, and building a life filled with love and laughter.",
    icon: Star,
  },
];

export function LoveTimeline() {
  return (
    <section className="py-20 px-4 max-w-5xl mx-auto relative">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-24"
      >
        <h2 className="font-serif text-5xl md:text-6xl text-rose-950 mb-6 tracking-tight">Our Journey</h2>
        <div className="h-1 w-20 bg-rose-300 mx-auto rounded-full mb-6" />
        <p className="font-sans text-zinc-500 uppercase tracking-widest text-sm">Every step leads me back to you</p>
      </motion.div>

      <div className="relative">
        {/* Vertical Line */}
        <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-zinc-200 md:-translate-x-1/2" />

        <div className="space-y-20 md:space-y-32">
          {timelineEvents.map((event, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className={`relative flex flex-col md:flex-row gap-8 md:gap-0 items-center ${
                index % 2 === 0 ? 'md:flex-row-reverse' : ''
              }`}
            >
              {/* Timeline Dot */}
              <div className="absolute left-4 md:left-1/2 w-3 h-3 bg-rose-500 rounded-full ring-4 ring-white shadow-sm md:-translate-x-1/2 z-10 mt-1.5 md:mt-0" />

              {/* Content Card */}
              <div className="w-full md:w-1/2 pl-12 md:pl-0 md:px-16">
                <div className="group">
                  <div className="flex items-center gap-3 text-rose-500 mb-3 font-sans text-xs font-bold uppercase tracking-widest">
                    <event.icon size={14} />
                    <span>{event.year}</span>
                  </div>
                  <h3 className="font-serif text-3xl text-zinc-900 mb-4">{event.title}</h3>
                  <p className="text-zinc-500 leading-relaxed mb-6 font-light">
                    {event.description}
                  </p>
                </div>
              </div>

              {/* Empty space for the other side */}
              <div className="hidden md:block w-1/2" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Upload, X, Image as ImageIcon, Plus } from 'lucide-react';

interface Photo {
  id: string;
  url: string;
  aspectRatio?: number;
}

const INITIAL_PHOTOS: Photo[] = [];

export function PhotoGallery() {
  const [photos, setPhotos] = useState<Photo[]>(INITIAL_PHOTOS);
  const [selectedPhoto, setSelectedPhoto] = useState<Photo | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    const newPhotos: Photo[] = Array.from(files).map((file) => ({
      id: Math.random().toString(36).substr(2, 9),
      url: URL.createObjectURL(file),
    }));

    setPhotos((prev) => [...newPhotos, ...prev]);
  };

  const triggerUpload = () => {
    fileInputRef.current?.click();
  };

  return (
    <section className="py-20 px-4 max-w-6xl mx-auto">
      <motion.div
        initial={{ opacity: 0, filter: "blur(10px)" }}
        whileInView={{ opacity: 1, filter: "blur(0px)" }}
        viewport={{ once: true, margin: "-10%" }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="text-center mb-12"
      >
        <h2 className="font-handwriting text-5xl md:text-6xl text-rose-600 mb-4">Our Memories</h2>
        <p className="font-serif text-rose-800/70 italic text-xl mb-8">Capturing our beautiful moments together</p>
        
        <button
          onClick={triggerUpload}
          className="inline-flex items-center gap-2 px-6 py-3 bg-rose-500 text-white rounded-full hover:bg-rose-600 transition-colors shadow-md hover:shadow-lg font-medium"
        >
          <Plus size={20} />
          <span>Add Photo</span>
        </button>
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          className="hidden"
          accept="image/*"
          multiple
        />
      </motion.div>

      <div className="columns-1 sm:columns-2 md:columns-3 gap-4 space-y-4">
        {photos.map((photo, index) => (
          <motion.div
            key={photo.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.05 }}
            layoutId={`photo-${photo.id}`}
            onClick={() => setSelectedPhoto(photo)}
            className="break-inside-avoid cursor-pointer group relative overflow-hidden rounded-xl shadow-md hover:shadow-xl transition-shadow"
          >
            <img
              src={photo.url}
              alt="Memory"
              className="w-full h-auto object-cover transform group-hover:scale-105 transition-transform duration-500"
              loading="lazy"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
              <div className="bg-white/90 p-3 rounded-full text-rose-500 shadow-lg transform scale-50 group-hover:scale-100 transition-transform duration-300">
                <ImageIcon size={24} />
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {selectedPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            onClick={() => setSelectedPhoto(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4 backdrop-blur-md"
          >
            <motion.button
              initial={{ opacity: 0, scale: 0.8, rotate: -90 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.8, rotate: 90 }}
              transition={{ delay: 0.1, duration: 0.3 }}
              onClick={() => setSelectedPhoto(null)}
              className="absolute top-6 right-6 text-white/70 hover:text-white hover:bg-white/10 rounded-full transition-colors p-2 z-50"
            >
              <X size={32} />
            </motion.button>
            
            <motion.div
              layoutId={`photo-${selectedPhoto.id}`}
              transition={{ type: "spring", stiffness: 300, damping: 30, mass: 0.8 }}
              className="relative max-w-7xl max-h-[90vh] w-auto h-auto rounded-lg overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={selectedPhoto.url}
                alt="Full size memory"
                className="max-w-full max-h-[90vh] object-contain"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

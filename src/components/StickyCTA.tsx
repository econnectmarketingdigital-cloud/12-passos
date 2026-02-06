import { ArrowRight } from 'lucide-react';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const StickyCTA = () => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            // Show CTA after scrolling past the Hero section (approx 600px)
            const show = window.scrollY > 600;
            setIsVisible(show);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <AnimatePresence>
            {isVisible && (
                <motion.div
                    initial={{ y: 100 }}
                    animate={{ y: 0 }}
                    exit={{ y: 100 }}
                    transition={{ duration: 0.3 }}
                    className="fixed bottom-0 left-0 right-0 z-50 p-4 bg-white border-t border-gray-200 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)] md:hidden"
                >
                    <div className="flex items-center justify-between gap-4 max-w-md mx-auto">
                        <div className="flex flex-col">
                            <span className="text-xs text-gray-500 line-through">De R$ 47,00</span>
                            <span className="text-lg font-bold text-brand-green">Por R$ 27,00</span>
                        </div>
                        <a
                            href="https://pay.hotmart.com/T103379720N"
                            className="flex-1 bg-brand-green hover:bg-green-600 text-white font-bold py-3 px-4 rounded-lg text-sm flex items-center justify-center gap-2 shadow-md active:scale-95 transition-all"
                        >
                            COMPRAR AGORA
                            <ArrowRight className="w-4 h-4" />
                        </a>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default StickyCTA;

import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { useBoot } from '../../hooks/useBoot';

const BootScreen = ({ onFinish }) => {
    useBoot(onFinish);

    return (
        <div className="fixed inset-0 bg-black z-50 flex flex-col items-center justify-center text-white">
            <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1 }}
                className="flex flex-col items-center"
            >
                <img src="/logos2.png" alt="Logo" className="w-32 h-32 mb-4" />
                <div className="w-12 h-12 mt-4 border-4 border-t-blue-500 border-white/30 rounded-full animate-spin"></div>
            </motion.div>
        </div>
    );
};

export default BootScreen;

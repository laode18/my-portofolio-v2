import { motion } from 'framer-motion';
import { FaWindows } from 'react-icons/fa';
import { START_MENU_APPS } from '../../data/appConfig';

const StartMenu = ({ isOpen, onClose, openApp }) => {
    if (!isOpen) return null;

    return (
        <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 20, opacity: 0 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            onClick={(e) => e.stopPropagation()}
            className="absolute bottom-14 left-4 md:left-1/2 md:-translate-x-1/2 w-[90%] md:w-[600px] h-[500px] bg-white/80 backdrop-blur-2xl rounded-xl shadow-2xl border border-white/40 p-6 z-[200] flex flex-col"
            role="dialog"
            aria-label="Start Menu"
        >
            <h2 className="text-lg font-semibold mb-4 text-gray-800">Pinned Apps</h2>
            <div className="grid grid-cols-4 md:grid-cols-6 gap-4 overflow-y-auto">
                {START_MENU_APPS.map((item) => (
                    <button
                        key={item}
                        onClick={() => {
                            openApp(item);
                            onClose();
                        }}
                        className="flex flex-col items-center gap-2 p-3 hover:bg-white/60 rounded-lg transition-colors group"
                        aria-label={`Open ${item}`}
                    >
                        <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center text-white shadow-md group-hover:scale-105 transition-transform">
                            <span className="text-xl font-bold">{item[0]}</span>
                        </div>
                        <span className="text-xs font-medium text-gray-700">{item}</span>
                    </button>
                ))}
            </div>

            <div className="mt-auto border-t border-gray-300 pt-4 flex justify-between items-center">
                <div className="flex items-center gap-3">
                    <div
                        className="w-9 h-9 bg-gradient-to-tr from-blue-400 to-purple-500 rounded-full shadow-inner"
                        aria-hidden="true"
                    ></div>
                    <span className="text-sm font-medium text-gray-700">Guest User</span>
                </div>
                <button
                    className="p-2 hover:bg-gray-200 rounded text-gray-600"
                    aria-label="Power options"
                >
                    <FaWindows />
                </button>
            </div>
        </motion.div>
    );
};

export default StartMenu;

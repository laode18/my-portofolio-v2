import { motion, AnimatePresence } from 'framer-motion';

const ContextMenu = ({ contextMenu, activeWindowId, onClose, onFocus }) => {
    if (!contextMenu) return null;

    return (
        <>
            <AnimatePresence>
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="fixed bg-white/95 backdrop-blur-md rounded-lg shadow-2xl border border-gray-200 py-2 z-[100] min-w-[180px]"
                    style={{ left: contextMenu.x, top: contextMenu.y }}
                    onClick={onClose}
                    role="menu"
                    aria-label="Window options"
                >
                    <div className="px-3 py-1 text-xs font-semibold text-gray-500 border-b border-gray-200 mb-1">
                        Open {contextMenu.baseType === 'file-explorer' ? 'Folders' : 'Windows'}
                    </div>
                    {contextMenu.windows.map((win) => {
                        const IconComponent = win.icon;
                        return (
                            <button
                                key={win.id}
                                onClick={(e) => {
                                    e.stopPropagation();
                                    onFocus(win.id);
                                }}
                                className={`w-full text-left px-4 py-2 text-sm hover:bg-blue-500 hover:text-white transition-colors flex items-center gap-2 ${activeWindowId === win.id ? 'bg-blue-100 text-blue-700' : 'text-gray-700'}`}
                                role="menuitem"
                            >
                                <IconComponent size={14} aria-hidden="true" />
                                {win.title}
                            </button>
                        );
                    })}
                </motion.div>
            </AnimatePresence>

            {/* Overlay untuk klik di luar context menu */}
            <div className="fixed inset-0 z-[99]" onClick={onClose} aria-hidden="true" />
        </>
    );
};

export default ContextMenu;

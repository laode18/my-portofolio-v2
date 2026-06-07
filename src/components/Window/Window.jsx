import { motion } from 'framer-motion';
import { FaTimes, FaMinus, FaRegWindowMaximize, FaRegWindowRestore } from 'react-icons/fa';
import { TASKBAR_HEIGHT } from '../../constants';

const Window = ({
    id,
    title,
    icon: Icon,
    content,
    onClose,
    onMaximize,
    onMinimize,
    zIndex,
    onFocus,
    position,
    isMaximized,
    previousPosition,
    previousSize,
}) => {
    const handleMaximize = () => onMaximize(id, !isMaximized);

    const windowStyle = isMaximized
        ? {
              left: 0,
              top: 0,
              width: '100vw',
              height: `calc(100vh - ${TASKBAR_HEIGHT}px)`,
              zIndex,
              borderRadius: 0,
          }
        : {
              left: position?.x || 50,
              top: position?.y || 50,
              width: previousSize?.width || 'min(600px, 90vw)',
              height: previousSize?.height || 'min(400px, 80vh)',
              zIndex,
              borderRadius: '0.5rem',
          };

    return (
        <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1, ...windowStyle }}
            exit={{ scale: 0.95, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
            className="absolute bg-white/90 backdrop-blur-md shadow-2xl border border-white/40 overflow-hidden flex flex-col"
            style={windowStyle}
            onMouseDown={onFocus}
        >
            {/* Header */}
            <div
                className={`h-10 bg-gray-100/50 flex items-center justify-between px-4 border-b border-gray-200 ${!isMaximized ? 'cursor-grab active:cursor-grabbing' : ''}`}
                onDoubleClick={handleMaximize}
            >
                <div className="flex items-center gap-2 text-sm font-medium text-gray-700">
                    <Icon className="text-blue-600" />
                    <span>{title}</span>
                </div>
                <div className="flex gap-1">
                    <button
                        onClick={() => onMinimize?.(id)}
                        className="p-1.5 hover:bg-gray-200 rounded text-gray-500 transition-colors"
                        title="Minimize"
                        aria-label="Minimize"
                    >
                        <FaMinus size={11} />
                    </button>
                    <button
                        onClick={handleMaximize}
                        className="p-1.5 hover:bg-gray-200 rounded text-gray-500 transition-colors"
                        title={isMaximized ? 'Restore' : 'Maximize'}
                        aria-label={isMaximized ? 'Restore' : 'Maximize'}
                    >
                        {isMaximized ? (
                            <FaRegWindowRestore size={11} />
                        ) : (
                            <FaRegWindowMaximize size={11} />
                        )}
                    </button>
                    <button
                        onClick={() => onClose(id)}
                        className="p-1.5 hover:bg-red-500 hover:text-white rounded text-gray-500 transition-colors"
                        title="Close"
                        aria-label="Close"
                    >
                        <FaTimes size={11} />
                    </button>
                </div>
            </div>

            {/* Content */}
            <div className="flex-1 p-4 md:p-6 overflow-auto text-gray-800 bg-white/50">
                {content}
            </div>
        </motion.div>
    );
};

export default Window;

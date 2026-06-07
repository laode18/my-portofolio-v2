import { memo } from 'react';

const TaskbarItem = memo(
    ({ item, hasOpenWindow, isActive, groupedCount, onClick, onContextMenu, tooltip }) => {
        const IconComponent = item.icon;

        return (
            <button
                onClick={onClick}
                onContextMenu={onContextMenu}
                className={`p-2 md:p-3 rounded-lg hover:bg-white/50 transition-all relative group ${isActive ? 'bg-white/60 shadow-inner' : ''} ${hasOpenWindow ? 'border-b-2 border-blue-500' : ''}`}
                title={tooltip}
                aria-label={tooltip}
            >
                {typeof IconComponent === 'string' ? (
                    <span className={`${item.color} drop-shadow-sm`}>{IconComponent}</span>
                ) : (
                    <IconComponent size={20} className={`${item.color} drop-shadow-sm`} />
                )}

                {hasOpenWindow && groupedCount > 1 && (
                    <span className="absolute -top-1 -right-1 bg-blue-500 text-white text-[9px] w-4 h-4 rounded-full flex items-center justify-center">
                        {groupedCount}
                    </span>
                )}

                <span className="absolute -top-10 left-1/2 -translate-x-1/2 bg-gray-800 text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none z-50">
                    {tooltip}
                </span>
            </button>
        );
    }
);

TaskbarItem.displayName = 'TaskbarItem';

export default TaskbarItem;

import { memo, useCallback, useRef } from 'react';

const DesktopIcon = memo(({ item, onDoubleClick, onClick }) => {
    const IconComponent = item.icon;
    const clickTimerRef = useRef(null);
    const DOUBLE_CLICK_DELAY = 250;

    const handleClick = useCallback(() => {
        clickTimerRef.current = setTimeout(() => {
            if (onClick) {
                onClick(item.name);
            }
        }, DOUBLE_CLICK_DELAY);
    }, [onClick, item.name]);

    const handleDoubleClick = useCallback(
        (e) => {
            e.preventDefault();
            e.stopPropagation();

            if (clickTimerRef.current) {
                clearTimeout(clickTimerRef.current);
                clickTimerRef.current = null;
            }

            if (onDoubleClick) {
                onDoubleClick(item.name);
            }
        },
        [onDoubleClick, item.name]
    );

    const handleContextMenu = useCallback((e) => {
        if (clickTimerRef.current) {
            clearTimeout(clickTimerRef.current);
            clickTimerRef.current = null;
        }
    }, []);

    return (
        <button
            onClick={handleClick}
            onDoubleClick={handleDoubleClick}
            onContextMenu={handleContextMenu}
            className="flex flex-col items-center gap-1 w-20 p-2 rounded hover:bg-white/20 transition-colors text-white group"
            aria-label={`Open ${item.name}`}
        >
            <IconComponent
                size={40}
                className="text-blue-300 drop-shadow-md group-hover:text-blue-200"
                aria-hidden="true"
            />
            <span className="text-xs text-center drop-shadow-md bg-black/40 px-2 py-0.5 rounded backdrop-blur-sm">
                {item.name}
            </span>
        </button>
    );
});

DesktopIcon.displayName = 'DesktopIcon';

export default DesktopIcon;

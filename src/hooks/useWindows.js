import { useState, useCallback } from 'react';
import {
    INITIAL_Z_INDEX,
    DEFAULT_WINDOW_POSITION,
    DEFAULT_WINDOW_SIZE,
    WINDOW_OFFSET_STEP,
} from '../constants';

export const useWindows = () => {
    const [windows, setWindows] = useState([]);
    const [activeWindowId, setActiveWindowId] = useState(null);
    const [nextZIndex, setNextZIndex] = useState(INITIAL_Z_INDEX);

    const focusWindow = useCallback(
        (id) => {
            setActiveWindowId(id);
            setNextZIndex((prev) => prev + 1);
            setWindows((prev) =>
                prev.map((win) =>
                    win.id === id ? { ...win, zIndex: nextZIndex, minimized: false } : win
                )
            );
        },
        [nextZIndex]
    );

    const addWindow = useCallback(
        (windowConfig) => {
            const newWindow = {
                id: Date.now(),
                position: {
                    x: DEFAULT_WINDOW_POSITION.x + ((windows.length * WINDOW_OFFSET_STEP) % 200),
                    y: DEFAULT_WINDOW_POSITION.y + ((windows.length * WINDOW_OFFSET_STEP) % 200),
                },
                size: { ...DEFAULT_WINDOW_SIZE },
                isMaximized: false,
                previousPosition: null,
                previousSize: null,
                minimized: false,
                zIndex: nextZIndex,
                ...windowConfig,
            };

            setWindows((prev) => [...prev, newWindow]);
            setActiveWindowId(newWindow.id);
            setNextZIndex((prev) => prev + 1);

            return newWindow.id;
        },
        [windows.length, nextZIndex]
    );

    const closeWindow = useCallback(
        (id) => {
            setWindows((prev) => {
                const remaining = prev.filter((w) => w.id !== id);
                if (activeWindowId === id && remaining.length > 0) {
                    setActiveWindowId(remaining[remaining.length - 1].id);
                }
                return remaining;
            });
        },
        [activeWindowId]
    );

    const toggleMaximize = useCallback(
        (id, shouldMaximize) => {
            setWindows((prev) =>
                prev.map((win) => {
                    if (win.id !== id) return win;
                    if (shouldMaximize) {
                        return {
                            ...win,
                            isMaximized: true,
                            previousPosition: { ...win.position },
                            previousSize: { ...win.size },
                        };
                    } else {
                        return {
                            ...win,
                            isMaximized: false,
                            position: win.previousPosition || win.position,
                            size: win.previousSize || win.size,
                        };
                    }
                })
            );
            focusWindow(id);
        },
        [focusWindow]
    );

    const toggleMinimize = useCallback((id) => {
        setWindows((prev) =>
            prev.map((win) => (win.id === id ? { ...win, minimized: !win.minimized } : win))
        );
    }, []);

    const restoreWindow = useCallback(
        (id) => {
            setWindows((prev) =>
                prev.map((win) => (win.id === id ? { ...win, minimized: false } : win))
            );
            focusWindow(id);
        },
        [focusWindow]
    );

    const getVisibleWindows = useCallback(() => {
        return windows.filter((w) => !w.minimized);
    }, [windows]);

    const getActiveWindowsForTaskbar = useCallback(() => {
        return windows.map((w) => ({
            id: w.id,
            title: w.title,
            icon: w.icon,
            baseType: w.baseType,
            active: activeWindowId === w.id,
        }));
    }, [windows, activeWindowId]);

    return {
        windows,
        activeWindowId,
        nextZIndex,
        focusWindow,
        addWindow,
        closeWindow,
        toggleMaximize,
        toggleMinimize,
        restoreWindow,
        getVisibleWindows,
        getActiveWindowsForTaskbar,
        setActiveWindowId,
        setNextZIndex,
        setWindows,
    };
};

import { useEffect } from 'react';
import { BOOT_DURATION } from '../constants';

export const useBoot = (onFinish) => {
    useEffect(() => {
        const timer = setTimeout(() => {
            console.log('Booting selesai, masuk desktop...');
            onFinish();
        }, BOOT_DURATION);

        return () => clearTimeout(timer);
    }, [onFinish]);
};

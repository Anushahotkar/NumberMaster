import { useState, useEffect } from 'react';

/**
 * Manages the game countdown timer.
 * @param {number} initialTime - The starting time in seconds.
 * @param {boolean} isPaused - Flag to pause the timer (e.g., during game over).
 * @returns {{timeRemaining: number, resetTimer: function}}
 */
export const useTimer = (initialTime, isPaused) => {
    const [timeRemaining, setTimeRemaining] = useState(initialTime);

    // Effect to start/stop the timer
    useEffect(() => {
        // Reset time if initialTime changes (i.e., new level starts)
        setTimeRemaining(initialTime);
    }, [initialTime]);

    useEffect(() => {
        if (isPaused || timeRemaining <= 0) return;

        const timerId = setInterval(() => {
            setTimeRemaining(prev => {
                if (prev <= 1) {
                    clearInterval(timerId);
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);

        return () => clearInterval(timerId);
    }, [isPaused, timeRemaining]);

    const resetTimer = () => setTimeRemaining(initialTime);

    return { timeRemaining, resetTimer };
};
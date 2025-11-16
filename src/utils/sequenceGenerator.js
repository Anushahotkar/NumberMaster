import { GRID_W, LEVEL_CONFIG } from './constants';

/**
 * Generates a shuffled sequence of numbers (1-9).
 */
export const generateFullSequence = (length) => {
    let numbers = [];
    // Generate a good mix of numbers
    for (let i = 0; i < length; i++) {
        numbers.push(Math.floor(Math.random() * 9) + 1);
    }
    // Simple shuffle (Fisher-Yates style)
    for (let i = numbers.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [numbers[i], numbers[j]] = [numbers[j], numbers[i]];
    }
    return numbers;
};

/**
 * Initializes the game state for a new level based on the sequence.
 */
export const initializeLevel = (level, sequence) => {
    const config = LEVEL_CONFIG[level];
    const initialCellCount = config.rows * GRID_W;
    const initialGridData = sequence.slice(0, initialCellCount);
    const remainingSequence = sequence.slice(initialCellCount);

    const initialGrid = initialGridData.map((value, index) => ({
        id: index, // Unique ID for initial state
        value: value,
        isMatched: false,
        isDull: false,
        isShaking: false,
        isGlowing: false,
    }));

    return {
        level: level,
        grid: initialGrid,
        sequence: remainingSequence,
        score: 0,
        goal: config.goal,
        timeRemaining: config.timer,
        selectedCell: null,
        message: '',
        isGameOver: false,
    };
};
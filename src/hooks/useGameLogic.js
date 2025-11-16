import { useState, useEffect, useCallback, useMemo } from 'react';
import { GRID_W, LEVEL_CONFIG, INITIAL_SEQUENCE_LENGTH } from '../utils/constants';
import { generateFullSequence, initializeLevel } from '../utils/sequenceGenerator';
import { checkMatch } from '../utils/matchingLogic';

export const useGameLogic = () => {
    // Generate a long, reusable sequence once
    const fullSequence = useMemo(() => generateFullSequence(INITIAL_SEQUENCE_LENGTH), []);

    const [gameState, setGameState] = useState(() => initializeLevel(1, fullSequence));

    const { level, grid, sequence, score, goal, timeRemaining, selectedCell, message, isGameOver } = gameState;

    const currentConfig = LEVEL_CONFIG[level];

    // --- Timer Effect ---
    useEffect(() => {
        if (isGameOver || timeRemaining <= 0) return;

        const timerId = setInterval(() => {
            setGameState(prev => {
                if (prev.timeRemaining <= 1) {
                    clearInterval(timerId);
                    return { ...prev, timeRemaining: 0, isGameOver: true, message: "Time's Up!" };
                }
                return { ...prev, timeRemaining: prev.timeRemaining - 1 };
            });
        }, 1000);

        return () => clearInterval(timerId);
    }, [isGameOver, timeRemaining]);

    // --- Win/Lose Condition Check ---
    useEffect(() => {
        if (isGameOver) return; // Prevent re-checking after game over

        if (score >= goal) {
            if (level < 3) {
                setGameState(prev => ({ ...prev, isGameOver: true, message: `Level ${level} Complete!`, nextLevel: level + 1 }));
            } else {
                setGameState(prev => ({ ...prev, isGameOver: true, message: "Congratulations! Game Master!", nextLevel: null }));
            }
        } else if (grid.length > 0 && grid.every(cell => cell.isMatched) && sequence.length === 0) {
             // If all matched, but goal not reached and no numbers left to add
            setGameState(prev => ({ ...prev, isGameOver: true, message: "No more moves and goal not met. Try again!", nextLevel: null }));
        }
    }, [grid, score, goal, level, sequence.length, isGameOver]);


    // --- Interaction Logic ---
    const handleCellClick = useCallback((index) => {
        const cell = grid[index];
        if (isGameOver || cell.isMatched) return;

        if (!selectedCell) {
            // First tap: Select and highlight
            setGameState(prev => ({
                ...prev,
                selectedCell: { index, value: cell.value, id: cell.id },
                grid: prev.grid.map((c, i) =>
                    i === index ? { ...c, isGlowing: true } : { ...c, isGlowing: false }
                )
            }));
        } else if (selectedCell.index === index) {
            // Second tap on the same cell: Deselect
            setGameState(prev => ({
                ...prev,
                selectedCell: null,
                grid: prev.grid.map(c => ({ ...c, isGlowing: false }))
            }));
        } else {
            // Second tap on a different cell: Attempt match
            const idx1 = selectedCell.index;
            const idx2 = index;

            if (checkMatch(grid, idx1, idx2)) {
                // Valid Match
                const newGrid = grid.map((c, i) => {
                    if (i === idx1 || i === idx2) {
                        // Mark as matched, which will cause them to be removed upon next Add Row
                        return { ...c, isMatched: true, isDull: true, isGlowing: false };
                    }
                    return { ...c, isGlowing: false };
                });

                setGameState(prev => ({
                    ...prev,
                    grid: newGrid,
                    selectedCell: null,
                    score: prev.score + (grid[idx1].value + grid[idx2].value) * 10,
                    message: `+${(grid[idx1].value + grid[idx2].value) * 10} Match!`,
                }));

                // Clear message after a brief display
                setTimeout(() => setGameState(prev => ({ ...prev, message: '' })), 800);

            } else {
                // Invalid Match: Shake/Red Flash
                const newGrid = grid.map((c, i) => (i === idx2 || i === idx1) ? { ...c, isShaking: true, isGlowing: false } : { ...c, isGlowing: false });

                setGameState(prev => ({
                    ...prev,
                    grid: newGrid,
                    selectedCell: null,
                    message: 'Invalid Match!',
                }));

                // Stop shaking and clear message after animation
                setTimeout(() => {
                    setGameState(prev => ({
                        ...prev,
                        grid: prev.grid.map(c => ({ ...c, isShaking: false })),
                        message: ''
                    }));
                }, 500);
            }
        }
    }, [grid, selectedCell, isGameOver]);

    // --- Add Row Logic ---
    const handleAddRow = useCallback(() => {
        if (sequence.length === 0 || isGameOver) {
            setGameState(prev => ({ ...prev, message: "No more numbers in the sequence!" }));
            setTimeout(() => setGameState(prev => ({ ...prev, message: '' })), 1500);
            return;
        }

        // 1. Filter out all matched (dull) cells. This is the cleanup step.
        const remainingCells = grid.slice(GRID_W);

        // 2. Prepare the new row of numbers (GRID_W cells)
        const newRowData = sequence.slice(0, GRID_W);

        // 3. Convert the new row data into cell objects
        const newCells = newRowData.map((value, index) => ({
            id: `new-${Date.now()}-${index}`, // Unique ID
            value: value,
            isMatched: false,
            isDull: false,
            isShaking: false,
            isGlowing: false,
        }));

        // 4. Create the new grid by appending the new row to the active cells.
        const newGrid = [...remainingCells, ...newCells];

        // 5. Update remaining sequence
        const newRemainingSequence = sequence.slice(GRID_W);

        setGameState(prev => ({
            ...prev,
            grid: newGrid,
            sequence: newRemainingSequence,
            selectedCell: null,
            message: 'New numbers added!',
        }));
        setTimeout(() => setGameState(prev => ({ ...prev, message: '' })), 1500);

    }, [grid, sequence, isGameOver]);

    // --- Game Control ---
    const handleNextLevel = useCallback(() => {
        if (gameState.nextLevel) {
            setGameState(initializeLevel(gameState.nextLevel, generateFullSequence(INITIAL_SEQUENCE_LENGTH)));
        } else {
            // Restart game after completion
            handleResetGame();
        }
    }, [gameState.nextLevel]);

    const handleResetGame = useCallback(() => {
        setGameState(initializeLevel(1, generateFullSequence(INITIAL_SEQUENCE_LENGTH)));
    }, []);

    // Return all state and handlers
    return {
        ...gameState,
        currentConfig,
        handleCellClick,
        handleAddRow,
        handleNextLevel,
        handleResetGame,
    };
};
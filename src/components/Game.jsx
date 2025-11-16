import React from 'react';
import { useGameLogic } from '../hooks/useGameLogic';
import GridDisplay from './GridDisplay';
import StatusBox from './StatusBox';
import ActionBar from './ActionBar';
import GameOverModal from './GameOverModal';
import MessageOverlay from './MessageOverlay';
import { GRID_W } from '../utils/constants';

const Game = () => {
    const {
        level, grid, sequence, score, goal, timeRemaining, message, isGameOver,
        currentConfig, handleCellClick, handleAddRow, handleNextLevel
    } = useGameLogic();
    const rowsRemaining = Math.floor(sequence.length / (GRID_W));

    return (
        <>
            <h1 className="text-4xl font-extrabold mb-6 text-center text-white drop-shadow-xl">
                <span className="text-cyan-400">Number</span> Master
            </h1>

            <StatusBox level={level} score={score} goal={currentConfig.goal} />
            
            <GridDisplay grid={grid} handleCellClick={handleCellClick} />
            
            <ActionBar 
                sequenceLength={rowsRemaining} 
                timeRemaining={timeRemaining} 
                handleAddRow={handleAddRow} 
                isGameOver={isGameOver}
            />
            
            <GameOverModal 
                isGameOver={isGameOver} 
                level={level} 
                score={score} 
                goal={currentConfig.goal} 
                message={message} 
                handleNextLevel={handleNextLevel} 
            />
            
            <MessageOverlay message={message} />
        </>
    );
};

export default Game;
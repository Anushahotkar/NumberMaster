import React from 'react';

const GameOverModal = ({ isGameOver, level, score, goal, message, handleNextLevel }) => {
    if (!isGameOver) return null;

    const isWin = score >= goal;
    const buttonText = isWin && level < 3 ? 'Go to Next Level' : 'Restart Game (Level 1)';

    return (
        <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 p-4">
            <div className="bg-gray-800 p-8 rounded-2xl shadow-2xl text-center max-w-sm w-full border-4 border-purple-500">
                <h2 className="text-4xl font-extrabold mb-4 text-yellow-400 drop-shadow-md">
                    {isWin ? "SUCCESS!" : "GAME OVER"}
                </h2>
                <p className="text-xl mb-6 text-white">{message}</p>
                <div className="text-lg text-indigo-300 mb-4">Final Score: <span className="text-white font-bold">{score}</span></div>

                <button
                    onClick={handleNextLevel}
                    className="w-full px-6 py-3 bg-cyan-500 hover:bg-cyan-600 text-gray-900 font-extrabold rounded-full transition duration-300 transform hover:scale-105 shadow-lg shadow-cyan-500/50"
                >
                    {buttonText}
                </button>
            </div>
        </div>
    );
};

export default GameOverModal;
import React from 'react';

const ActionBar = ({ sequenceLength, timeRemaining, handleAddRow, isGameOver }) => (
    <div className="flex justify-around items-center w-full p-4 bg-gray-800/70 rounded-xl shadow-lg border border-gray-700/50 mt-4">
        <button
            onClick={handleAddRow}
            disabled={sequenceLength === 0 || isGameOver}
            className="flex items-center space-x-2 px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white font-bold rounded-full shadow-lg shadow-purple-500/50 transition duration-300 disabled:opacity-50"
        >
            {/* SVG for Add Row (RefreshCcw icon lookalike) */}
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path></svg>
            <span>Add Row ({sequenceLength})</span>
        </button>
        <div className="flex items-center space-x-1 text-lg font-bold text-white bg-gray-700/50 px-3 py-1 rounded-full">
             {/* SVG for Clock */}
            <svg className="w-5 h-5 text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
            <span className="tabular-nums">
                {Math.floor(timeRemaining / 60).toString().padStart(2, '0')}:{ (timeRemaining % 60).toString().padStart(2, '0')}
            </span>
        </div>
    </div>
);

export default ActionBar;
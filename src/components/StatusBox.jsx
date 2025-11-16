import React from 'react';

const StatusBox = ({ level, score, goal }) => (
    <div className="flex justify-between items-center p-4 bg-gray-800/70 rounded-xl shadow-lg border border-gray-700/50 mb-4 w-full">
        <div className="text-center">
            <div className="text-xs text-indigo-300 uppercase">Stage</div>
            <div className="text-2xl font-extrabold text-white">{level}</div>
        </div>
        <div className="text-center">
            <div className="text-xs text-indigo-300 uppercase">Score</div>
            <div className="text-3xl font-extrabold text-yellow-400 tracking-wider drop-shadow-lg">{score}</div>
        </div>
        <div className="text-center">
            <div className="text-xs text-indigo-300 uppercase">Goal</div>
            <div className="text-xl font-bold text-green-400">{goal}</div>
        </div>
    </div>
);

export default StatusBox;
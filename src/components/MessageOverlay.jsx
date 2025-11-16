import React from 'react';

const MessageOverlay = ({ message }) => {
    if (!message) return null;

    let messageClass = 'text-white bg-indigo-600/90 shadow-xl shadow-indigo-500/50';
    if (message.includes('Invalid') || message.includes('No more numbers')) {
        messageClass = 'text-white bg-red-600/90 shadow-xl shadow-red-500/50';
    } else if (message.includes('Match') || message.includes('added')) {
        messageClass = 'text-white bg-green-600/90 shadow-xl shadow-green-500/50';
    }

    return (
        <div className={`fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 p-4 rounded-xl text-center font-extrabold text-2xl transition-opacity duration-300 ${messageClass}`}>
            {message}
        </div>
    );
};

export default MessageOverlay;
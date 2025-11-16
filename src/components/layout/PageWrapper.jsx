import React from 'react';

const PageWrapper = ({ children }) => {
    return (
        <div className="min-h-screen bg-gray-900 text-white font-sans flex items-center justify-center p-4" style={{
            // Using the fractal noise background defined in the original App.jsx
            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Cfilter id='f'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.6' numOctaves='3'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' fill='%23111827'/%3E%3Crect width='100%25' height='100%25' filter='url(%23f)' opacity='0.05'/%3E%3C/svg%3E")`,
        }}>
            {/* Custom CSS for neon and shake effects (Ideally moved to styles/animations.css) */}
            <style jsx="true">{`
                .text-shadow-neon {
                    text-shadow: 0 0 5px rgba(255, 255, 255, 0.5), 0 0 10px rgba(139, 92, 246, 0.7);
                }
                @keyframes shake {
                    0%, 100% { transform: translateX(0); }
                    20%, 60% { transform: translateX(-5px); }
                    40%, 80% { transform: translateX(5px); }
                }
                .animate-shake {
                    animation: shake 0.5s ease-in-out;
                }
            `}</style>
            <div className="w-full max-w-sm mx-auto flex flex-col items-center">
                {children}
            </div>
        </div>
    );
};

export default PageWrapper;
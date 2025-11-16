import React from 'react';
import Game from './components/Game';
import PageWrapper from './components/layout/PageWrapper';

const App = () => {
    return (
        <PageWrapper>
            {/* The Game component contains all the logic, status bars, and grid */}
            <Game />
        </PageWrapper>
    );
};

export default App;
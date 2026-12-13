import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router';

import Home from './pages/Home.jsx';
import Monkeys from './pages/Monkeys.jsx';
import MonkeyProfile from './pages/MonkeyProfile.jsx';
import Events from './pages/Events.jsx';
import GiftCodes from './pages/GiftCodes.jsx'
import Powers from './pages/Powers.jsx'
import NotFound from './pages/NotFound.jsx';

function App() {
    return (
        <BrowserRouter>
            <Routes>
                {/* Main Routes */}
                <Route path="/" element={<Home />} />
                <Route path="/Monkeys" element={<Monkeys />} />
                <Route path="/Events" element={<Events />} />
                <Route path="/GiftCodes" element={<GiftCodes />} />
                <Route path="/Powers" element={<Powers />} />

                {/* Dynamic Routes */}
                <Route
                    path="/monkeys/:name"
                    element={<MonkeyProfile />}
                />

                {/* Error */}
                <Route path="*" element={<NotFound />} />
            </Routes>
        </BrowserRouter>
    )
}

export default App;
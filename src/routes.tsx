import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from './pages/home';
import QuestionAnsPage from './pages/qa';

const CustomRouter = () => {
    return (
        <>
            <Router>
                <Routes>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/qa/:id" element={<QuestionAnsPage />} />

                </Routes>

            </Router>
        </>
    )
}

export default CustomRouter

import React from 'react';
import App from './App';
import ReactDOM from 'react-dom/client';
import AuthProvider from './contexts/AuthContext';
import { BrowserRouter as Router } from 'react-router-dom';
import CssBaseline from '@mui/material/CssBaseline';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
        <AuthProvider>
            <Router>
                <CssBaseline />
                <App />
            </Router>
        </AuthProvider>
);

import React, { useContext } from 'react';
import { AuthContext } from '../contexts/AuthContext';
import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ children, roles }) => {
    const { auth } = useContext(AuthContext);

    console.log("ProtectedRoute - auth:", auth);
    console.log("ProtectedRoute - roles:", roles);

    if (!auth.token) {
        return <Navigate to="/login" />;
    }

    return children;
};

export default ProtectedRoute;

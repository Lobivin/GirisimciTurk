import React from 'react';
import {Routes, Route, Navigate} from 'react-router-dom';
import Login from './components/Auth/Login';
import Register from './components/Auth/Register';
import Dashboard from './pages/Dashboard';
import ProtectedRoute from './components/ProtectedRoute';
import CreateCategory from './components/Categories/CreateCategory';
import GetAllCategories from './components/Categories/GetAllCategories';
import UpdateCategory from './components/Categories/UpdateCategory';
import DeleteCategory from './components/Categories/DeleteCategory';
import CreateContent from './components/Contents/CreateContent';
import GetAllContents from './components/Contents/GetAllContents';
import UpdateContent from './components/Contents/UpdateContent';
import DeleteContent from './components/Contents/DeleteContent';
import CreateComment from './components/Comments/CreateComment';
import GetCommentsByContent from './components/Comments/GetCommentsByContent';
import UpdateComment from './components/Comments/UpdateComment';
import DeleteComment from './components/Comments/DeleteComment';
import PurchaseContent from './components/Purchases/PurchaseContent';
import GetMyPurchases from './components/Purchases/GetMyPurchases';
import UpdatePurchase from './components/Purchases/UpdatePurchase';
import DeletePurchase from './components/Purchases/DeletePurchase';
import NotFound from './pages/NotFound';
import Unauthorized from './pages/Unauthorized';
import RegisterAdmin from "./components/Auth/RegisterAdmin";

const App = () => {
    return (
        <Routes>
            <Route path="/" element={<Navigate to="/login" />} />
            <Route path='/login' element={<Login />} />
            <Route path='/register' element={<Register />} />
            <Route path='/registeradmin' element={<RegisterAdmin />} />
            <Route
                path='/dashboard'
                element={
                    <ProtectedRoute roles={['ROLE_ADMIN', 'ROLE_USER']}>
                        <Dashboard />
                    </ProtectedRoute>
                }
            />
            <Route
                path='/create-category'
                element={
                    <ProtectedRoute roles={['ROLE_ADMIN']}>
                        <CreateCategory />
                    </ProtectedRoute>
                }
            />
            <Route
                path='/categories'
                element={
                    <ProtectedRoute roles={['ROLE_ADMIN', 'ROLE_USER']}>
                        <GetAllCategories />
                    </ProtectedRoute>
                }
            />
            <Route
                path='/update-category/:id'
                element={
                    <ProtectedRoute roles={['ROLE_ADMIN']}>
                        <UpdateCategory />
                    </ProtectedRoute>
                }
            />
            <Route
                path='/delete-category/:id'
                element={
                    <ProtectedRoute roles={['ROLE_ADMIN']}>
                        <DeleteCategory />
                    </ProtectedRoute>
                }
            />
            <Route
                path='/create-content'
                element={
                    <ProtectedRoute roles={['ROLE_ADMIN']}>
                        <CreateContent />
                    </ProtectedRoute>
                }
            />
            <Route
                path='/contents'
                element={
                    <ProtectedRoute roles={['ROLE_ADMIN', 'ROLE_USER']}>
                        <GetAllContents />
                    </ProtectedRoute>
                }
            />
            <Route
                path='/update-content/:id'
                element={
                    <ProtectedRoute roles={['ROLE_ADMIN']}>
                        <UpdateContent />
                    </ProtectedRoute>
                }
            />
            <Route
                path='/delete-content/:id'
                element={
                    <ProtectedRoute roles={['ROLE_ADMIN']}>
                        <DeleteContent />
                    </ProtectedRoute>
                }
            />
            <Route
                path='/create-comment'
                element={
                    <ProtectedRoute roles={['ROLE_ADMIN', 'ROLE_USER']}>
                        <CreateComment />
                    </ProtectedRoute>
                }
            />
            <Route
                path='/comments/content/:contentId'
                element={
                    <ProtectedRoute roles={['ROLE_ADMIN', 'ROLE_USER']}>
                        <GetCommentsByContent />
                    </ProtectedRoute>
                }
            />
            <Route
                path="/update-comment/:id"
                element={
                    <ProtectedRoute roles={['ROLE_ADMIN', 'ROLE_USER']}>
                        <UpdateComment />
                    </ProtectedRoute>
                }
            />
            <Route
                path='/delete-comment/:id'
                element={
                    <ProtectedRoute roles={['ROLE_ADMIN', 'ROLE_USER']}>
                        <DeleteComment />
                    </ProtectedRoute>
                }
            />
            <Route
                path='/purchase-content'
                element={
                    <ProtectedRoute roles={['ROLE_ADMIN', 'ROLE_USER']}>
                        <PurchaseContent />
                    </ProtectedRoute>
                }
            />
            <Route
                path='/my-purchases'
                element={
                    <ProtectedRoute roles={['ROLE_ADMIN', 'ROLE_USER']}>
                        <GetMyPurchases />
                    </ProtectedRoute>
                }
            />
            <Route
                path='/update-purchase/:id'
                element={
                    <ProtectedRoute roles={['ROLE_ADMIN', 'ROLE_USER']}>
                        <UpdatePurchase />
                    </ProtectedRoute>
                }
            />
            <Route
                path='/delete-purchase/:id'
                element={
                    <ProtectedRoute roles={['ROLE_ADMIN', 'ROLE_USER']}>
                        <DeletePurchase />
                    </ProtectedRoute>
                }
            />
            <Route path='/unauthorized' element={<Unauthorized />} />
            <Route path='*' element={<NotFound />} />
        </Routes>
    );
};

export default App;

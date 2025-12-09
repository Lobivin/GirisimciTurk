import React, { useEffect } from 'react';
import api from '../../services/api';
import { Container, Typography, Button } from '@mui/material';
import { useParams, useNavigate } from 'react-router-dom';

const DeleteCategory = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    useEffect(() => {
        const deleteCategory = async () => {
            try {
                await api.delete(`/contentcategories/${id}`);
                alert('Category deleted successfully');
                navigate('/categories');
            } catch (error) {
                console.error(error);
                alert('Failed to delete category');
            }
        };
        deleteCategory();
    }, [id, navigate]);

    return (
        <Container>
            <Typography variant='h4' gutterBottom>
                Deleting Category...
            </Typography>
        </Container>
    );
};

export default DeleteCategory;

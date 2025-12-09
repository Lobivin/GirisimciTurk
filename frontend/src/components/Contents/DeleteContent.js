import React, { useEffect } from 'react';
import api from '../../services/api';
import { Container, Typography } from '@mui/material';
import { useParams, useNavigate } from 'react-router-dom';

const DeleteContent = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    useEffect(() => {
        const deleteContent = async () => {
            try {
                await api.delete(`/contents/${id}`);
                alert('Content deleted successfully');
                navigate('/contents');
            } catch (error) {
                console.error(error);
                alert('Failed to delete content');
            }
        };
        deleteContent();
    }, [id, navigate]);

    return (
        <Container>
            <Typography variant='h4' gutterBottom>
                Deleting Content...
            </Typography>
        </Container>
    );
};

export default DeleteContent;

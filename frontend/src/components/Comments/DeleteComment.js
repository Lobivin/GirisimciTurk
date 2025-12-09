import React, { useEffect } from 'react';
import api from '../../services/api';
import { Container, Typography } from '@mui/material';
import { useParams, useNavigate } from 'react-router-dom';

const DeleteComment = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    useEffect(() => {
        const deleteComment = async () => {
            try {
                await api.delete(`/comments/${id}`);
                alert('Comment deleted successfully');
                navigate(-1);
            } catch (error) {
                console.error(error);
                alert('Failed to delete comment');
            }
        };
        deleteComment();
    }, [id, navigate]);

    return (
        <Container>
            <Typography variant='h4' gutterBottom>
                Deleting Comment...
            </Typography>
        </Container>
    );
};

export default DeleteComment;

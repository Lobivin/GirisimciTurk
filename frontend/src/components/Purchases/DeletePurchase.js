import React, { useEffect } from 'react';
import api from '../../services/api';
import { Container, Typography } from '@mui/material';
import { useParams, useNavigate } from 'react-router-dom';

const DeletePurchase = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    useEffect(() => {
        const deletePurchase = async () => {
            try {
                await api.delete(`/purchases/${id}`);
                alert('Purchase deleted successfully');
                navigate('/my-purchases');
            } catch (error) {
                console.error(error);
                alert('Failed to delete purchase');
            }
        };
        deletePurchase();
    }, [id, navigate]);

    return (
        <Container>
            <Typography variant='h4' gutterBottom>
                Deleting Purchase...
            </Typography>
        </Container>
    );
};

export default DeletePurchase;

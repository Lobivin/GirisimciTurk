import React, { useState } from 'react';
import api from '../../services/api';
import { Container, Typography, TextField, Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';

const PurchaseContent = () => {
    const [form, setForm] = useState({
        contentId: '',
    });
    const navigate = useNavigate();

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.post('/purchases', form);
            alert('Content purchased successfully');
            setForm({ contentId: '' });
        } catch (error) {
            console.error(error);
            alert('Failed to purchase content');
        }
    };

    return (
        <Container maxWidth='sm'>
            <Typography variant='h4' gutterBottom>
                Purchase Content
            </Typography>
            <form onSubmit={handleSubmit}>
                <TextField
                    fullWidth
                    margin='normal'
                    label='Content ID'
                    name='contentId'
                    value={form.contentId}
                    onChange={handleChange}
                    required
                />
                <Button variant='contained' color='primary' type='submit' fullWidth>
                    Purchase
                </Button>
            </form>
        </Container>
    );
};

export default PurchaseContent;

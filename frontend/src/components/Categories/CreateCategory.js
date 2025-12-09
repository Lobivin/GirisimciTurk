import React, { useState } from 'react';
import api from '../../services/api';
import { Container, Typography, TextField, Button } from '@mui/material';

const CreateCategory = () => {
    const [form, setForm] = useState({
        name: '',
        description: '',
    });

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.post('/contentcategories', form);
            alert('Category created successfully');
            setForm({ name: '', description: '' });
        } catch (error) {
            console.error(error);
            alert('Failed to create category');
        }
    };

    return (
        <Container maxWidth='sm'>
            <Typography variant='h4' gutterBottom>
                Create Category
            </Typography>
            <form onSubmit={handleSubmit}>
                <TextField
                    fullWidth
                    margin='normal'
                    label='Category Name'
                    name='name'
                    value={form.name}
                    onChange={handleChange}
                    required
                />
                <TextField
                    fullWidth
                    margin='normal'
                    label='Description'
                    name='description'
                    multiline
                    rows={4}
                    value={form.description}
                    onChange={handleChange}
                    required
                />
                <Button variant='contained' color='primary' type='submit' fullWidth>
                    Create
                </Button>
            </form>
        </Container>
    );
};

export default CreateCategory;

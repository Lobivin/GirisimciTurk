import React, { useState } from 'react';
import api from '../../services/api';
import { Container, Typography, TextField, Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';

const CreateComment = () => {
    const [form, setForm] = useState({
        text: '',
        contentId: '',
    });
    const navigate = useNavigate();

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.post('/comments', form);
            alert('Comment created successfully');
            setForm({ text: '', contentId: '' });
        } catch (error) {
            console.error(error);
            alert('Failed to create comment');
        }
    };

    return (
        <Container maxWidth='sm'>
            <Typography variant='h4' gutterBottom>
                Create Comment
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
                <TextField
                    fullWidth
                    margin='normal'
                    label='Comment Text'
                    name='text'
                    multiline
                    rows={4}
                    value={form.text}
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

export default CreateComment;

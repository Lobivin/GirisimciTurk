import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../../services/api';
import {
    Container,
    Typography,
    TextField,
    Button
} from '@mui/material';

const UpdateCategory = () => {

    const { id } = useParams();
    const navigate = useNavigate();


    const [name, setName] = useState('');
    const [description, setDescription] = useState('');


    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.put(`/contentcategories/${id}`, {
                name,
                description
            });
            alert('Category updated successfully');
            navigate('/categories');
        } catch (error) {
            console.error(error);
            alert('Failed to update category');
        }
    };

    return (
        <Container maxWidth="sm">
            <Typography variant="h4" gutterBottom>
                Update Category
            </Typography>
            <form onSubmit={handleSubmit}>
                <TextField
                    label="Category Name"
                    fullWidth
                    margin="normal"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />
                <TextField
                    label="Description"
                    fullWidth
                    margin="normal"
                    required
                    multiline
                    rows={4}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                />
                <Button
                    variant="contained"
                    color="primary"
                    type="submit"
                    fullWidth
                    sx={{ mt: 2 }}
                >
                    Update
                </Button>
            </form>
        </Container>
    );
};

export default UpdateCategory;

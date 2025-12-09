import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import { Container, Typography, TextField, Button, Select, MenuItem, InputLabel, FormControl } from '@mui/material';
import { useParams, useNavigate } from 'react-router-dom';

const UpdateContent = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [form, setForm] = useState({
        title: '',
        description: '',
        price: '',
        categoryIds: [],
    });
    const [categories, setCategories] = useState([]);

    useEffect(() => {
        const fetchContent = async () => {
            try {
                const response = await api.get(`/contents/${id}`);
                setForm({
                    title: response.data.title,
                    description: response.data.description,
                    price: response.data.price,
                    categoryIds: response.data.categoryIds,
                });
            } catch (error) {
                console.error(error);
                alert('Failed to fetch content');
            }
        };

        const fetchCategories = async () => {
            try {
                const response = await api.get('/contentcategories');
                setCategories(response.data);
            } catch (error) {
                console.error(error);
                alert('Failed to fetch categories');
            }
        };

        fetchContent();
        fetchCategories();
    }, [id]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm({ ...form, [name]: value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const payload = {
                ...form,
                price: parseFloat(form.price),
            };
            await api.put(`/contents/${id}`, payload);
            alert('Content updated successfully');
            navigate('/contents');
        } catch (error) {
            console.error(error);
            alert('Failed to update content');
        }
    };

    return (
        <Container maxWidth='sm'>
            <Typography variant='h4' gutterBottom>
                Update Content
            </Typography>
            <form onSubmit={handleSubmit}>
                <TextField
                    fullWidth
                    margin='normal'
                    label='Title'
                    name='title'
                    value={form.title}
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
                <TextField
                    fullWidth
                    margin='normal'
                    label='Price'
                    name='price'
                    type='number'
                    inputProps={{ step: '0.01' }}
                    value={form.price}
                    onChange={handleChange}
                    required
                />
                <FormControl fullWidth margin='normal'>
                    <InputLabel id='category-label'>Categories</InputLabel>
                    <Select
                        labelId='category-label'
                        name='categoryIds'
                        multiple
                        value={form.categoryIds}
                        onChange={handleChange}
                        renderValue={(selected) => selected.join(', ')}
                    >
                        {categories.map((category) => (
                            <MenuItem key={category.id} value={category.id}>
                                {category.name}
                            </MenuItem>
                        ))}
                    </Select>
                </FormControl>
                <Button variant='contained' color='primary' type='submit' fullWidth>
                    Update
                </Button>
            </form>
        </Container>
    );
};

export default UpdateContent;

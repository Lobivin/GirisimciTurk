import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import {
    Container,
    Typography,
    TextField,
    Button,
    Select,
    MenuItem,
    InputLabel,
    FormControl,
    Box,
    Paper,
    Grid
} from '@mui/material';

const CreateContent = () => {
    const [form, setForm] = useState({
        title: '',
        description: '',
        price: '',
        categoryIds: [],
    });
    const [categories, setCategories] = useState([]);
    const [createdContent, setCreatedContent] = useState(null);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const response = await api.get('/contentcategories');
                console.log('Categories API Response:', response.data);
                let fetchedCategories = Array.isArray(response.data.data)
                    ? response.data.data
                    : [];
                fetchedCategories.sort((a, b) => a.name.localeCompare(b.name));
                setCategories(fetchedCategories);
            } catch (err) {
                console.error(err);
                setError('Kategoriler getirilemedi');
            }
        };
        fetchCategories();
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm({ ...form, [name]: value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        try {
            const payload = {
                ...form,
                price: parseFloat(form.price),
            };

            const response = await api.post('/contents', payload);
            if (response.data.success) {
                setCreatedContent(response.data.data);
            } else {
                setError('İçerik oluşturulamadı');
            }
        } catch (err) {
            console.error(err);
            setError('İçerik oluşturulamadı');
        }
    };

    return (
        <Container maxWidth="md" sx={{ mt: 4, mb: 4 }}>
            <Typography variant="h4" gutterBottom>
                Create Content
            </Typography>
            <Paper elevation={3} sx={{ p: 3, mb: 4 }}>
                <form onSubmit={handleSubmit}>
                    <Grid container spacing={2}>
                        <Grid item xs={12}>
                            <TextField
                                fullWidth
                                label="Title"
                                name="title"
                                value={form.title}
                                onChange={handleChange}
                                required
                            />
                        </Grid>
                        <Grid item xs={12}>
                            <TextField
                                fullWidth
                                label="Description"
                                name="description"
                                multiline
                                rows={4}
                                value={form.description}
                                onChange={handleChange}
                                required
                            />
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <TextField
                                fullWidth
                                label="Price"
                                name="price"
                                type="number"
                                inputProps={{ step: '0.01' }}
                                value={form.price}
                                onChange={handleChange}
                                required
                            />
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <FormControl fullWidth required>
                                <InputLabel id="category-label">Categories</InputLabel>
                                <Select
                                    labelId="category-label"
                                    name="categoryIds"
                                    multiple
                                    value={form.categoryIds}
                                    onChange={handleChange}
                                    label="Categories"
                                    renderValue={(selected) =>
                                        selected
                                            .map((id) => {
                                                const cat = categories.find((cat) => cat.id === id);
                                                return cat ? cat.name : id;
                                            })
                                            .join(', ')
                                    }
                                >
                                    {categories.map((category) => (
                                        <MenuItem key={category.id} value={category.id}>
                                            {category.name}
                                        </MenuItem>
                                    ))}
                                </Select>
                            </FormControl>
                        </Grid>
                        {error && (
                            <Grid item xs={12}>
                                <Typography color="error">{error}</Typography>
                            </Grid>
                        )}
                        <Grid item xs={12}>
                            <Button variant="contained" color="primary" type="submit" fullWidth>
                                Create
                            </Button>
                        </Grid>
                    </Grid>
                </form>
            </Paper>

            {createdContent && (
                <Paper elevation={3} sx={{ p: 3 }}>
                    <Typography variant="h5" gutterBottom>
                        Created Content Details
                    </Typography>
                    <Box mb={2}>
                        <Typography variant="subtitle1"><strong>ID:</strong> {createdContent.id}</Typography>
                        <Typography variant="subtitle1"><strong>Title:</strong> {createdContent.title}</Typography>
                        <Typography variant="subtitle1"><strong>Description:</strong> {createdContent.description}</Typography>
                        <Typography variant="subtitle1"><strong>Price:</strong> {createdContent.price}</Typography>
                        <Typography variant="subtitle1">
                            <strong>Categories:</strong>{' '}
                            {createdContent.categoryRelationships &&
                                createdContent.categoryRelationships.map((cr) => cr.id).join(', ')}
                        </Typography>
                        <Typography variant="subtitle1">
                            <strong>Created By:</strong> {createdContent.createdBy}
                        </Typography>
                        <Typography variant="subtitle1">
                            <strong>Created At:</strong> {new Date(createdContent.createdAt).toLocaleString()}
                        </Typography>
                        <Typography variant="subtitle1">
                            <strong>Updated At:</strong> {new Date(createdContent.updatedAt).toLocaleString()}
                        </Typography>
                    </Box>
                </Paper>
            )}
        </Container>
    );
};

export default CreateContent;

import React, {useContext, useEffect, useState} from 'react';
import api from '../../services/api';
import { Container, Typography, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Button } from '@mui/material';
import { Link } from 'react-router-dom';
import {AuthContext} from "../../contexts/AuthContext";

const GetAllCategories = () => {
    const [categories, setCategories] = useState([]);
    const { auth } = useContext(AuthContext);
    const isAdmin = auth?.role === 'ROLE_ADMIN';
    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const response = await api.get('/contentcategories');
                console.log('API Response:', response.data); // Debugging
                setCategories(Array.isArray(response.data.data) ? response.data.data : []);
            } catch (error) {
                console.error(error);
                alert('Failed to fetch categories');
            }
        };
        fetchCategories();
    }, []);

    return (
        <Container>
            <Typography variant='h4' gutterBottom>
                All Categories
            </Typography>
            <TableContainer component={Paper}>
                <Table>
                    <TableHead>
                        <TableRow>
                            <TableCell>ID</TableCell>
                            <TableCell>Name</TableCell>
                            <TableCell>Description</TableCell>
                            <TableCell>Actions</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {categories.map((category) => (
                            <TableRow key={category.id}>
                                <TableCell>{category.id}</TableCell>
                                <TableCell>{category.name}</TableCell>
                                <TableCell>{category.description}</TableCell>
                                <TableCell>
                                    {isAdmin && (
                                        <>
                                            <Button
                                                variant='outlined'
                                                color='primary'
                                                component={Link}
                                                to={`/update-category/${category.id}`}
                                                style={{ marginRight: '8px' }}
                                            >
                                                Update
                                            </Button>
                                            <Button
                                                variant='outlined'
                                                color='secondary'
                                                component={Link}
                                                to={`/delete-category/${category.id}`}
                                            >
                                                Delete
                                            </Button>
                                        </>
                                    )}
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>
        </Container>
    );
};

export default GetAllCategories;

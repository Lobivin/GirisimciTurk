import React, { useState, useContext } from 'react';
import api from '../../services/api';
import { AuthContext } from '../../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { TextField, Button, Container, Typography } from '@mui/material';

const Login = () => {
    const [form, setForm] = useState({
        username: '',
        password: '',
    });
    const { login } = useContext(AuthContext);
    const navigate = useNavigate();
    const [error, setError] = useState(null);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(null);

        try {
            const response = await api.post("/auth/login", form);


            if (!response.data || !response.data.data || !response.data.data.token) {
                setError("Invalid response from server.");
                return;
            }


            const { token, username, role } = response.data.data;
            login({ token, username, role });
            navigate("/dashboard");


        } catch (error) {
            const errorMessage = error.response?.data?.message || "Login failed.";
            setError(errorMessage);
        }
    };



    return (
        <Container maxWidth='sm'>
            <Typography variant='h4' gutterBottom>
                Login
            </Typography>
            {error && (
                <Typography color="error" variant="body2">
                    {error}
                </Typography>
            )}
            <form onSubmit={handleSubmit}>
                <TextField
                    fullWidth
                    margin='normal'
                    label='Username'
                    name='username'
                    value={form.username}
                    onChange={handleChange}
                    required
                />
                <TextField
                    fullWidth
                    margin='normal'
                    label='Password'
                    name='password'
                    type='password'
                    value={form.password}
                    onChange={handleChange}
                    required
                />
                <Button variant='contained' color='primary' type='submit' fullWidth>
                    Login
                </Button>
            </form>
        </Container>
    );
};

export default Login;

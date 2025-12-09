import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../../services/api';
import {
    Container,
    Typography,
    TextField,
    Button,
    Alert
} from '@mui/material';

const UpdateComment = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const [text, setText] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {

            await api.put(`/comments/${id}`, { text });
            alert('Comment updated successfully');
            navigate(-1);
        } catch (err) {
            if (err.response && err.response.data && err.response.data.message) {
                setError(err.response.data.message);
            } else {
                setError('Failed to update comment');
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <Container maxWidth="sm">
            <Typography variant="h4" gutterBottom>
                Update Comment
            </Typography>

            {/* Hata varsa göster */}
            {error && (
                <Alert severity="error" sx={{ mb: 2 }}>
                    {error}
                </Alert>
            )}

            {/* Sadece PUT isteği sırasında loading durumu olsun */}
            {loading && <Typography>Loading...</Typography>}

            <form onSubmit={handleSubmit}>
                <TextField
                    fullWidth
                    margin="normal"
                    label="Comment Text"
                    name="text"
                    multiline
                    rows={4}
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    required
                />
                <Button
                    variant="contained"
                    color="primary"
                    type="submit"
                    fullWidth
                    sx={{ mt: 2 }}
                    disabled={loading}
                >
                    Update
                </Button>
            </form>
        </Container>
    );
};

export default UpdateComment;

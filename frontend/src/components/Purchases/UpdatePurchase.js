
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { TextField, Button, Container, Typography } from '@mui/material';
import api from '../../services/api';

const UpdateComment = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const [text, setText] = useState('');

    useEffect(() => {
        const fetchComment = async () => {
            try {
                const res = await api.get(`/comments/${id}`);

                setText(res.data.text || '');
            } catch (err) {
                console.error(err);
                alert('Failed to fetch comment for update.');
            }
        };

        fetchComment();
    }, [id]);

    const handleUpdate = async (e) => {
        e.preventDefault();
        try {
            await api.put(`/comments/${id}`, { text });
            alert('Comment updated successfully!');
            navigate('/contents');

        } catch (err) {
            console.error(err);
            alert('Failed to update comment.');
        }
    };

    return (
        <Container maxWidth="sm">
            <Typography variant="h5" gutterBottom>
                Update Comment
            </Typography>
            <form onSubmit={handleUpdate}>
                <TextField
                    label="Comment Text"
                    variant="outlined"
                    fullWidth
                    margin="normal"
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                />
                <Button type="submit" variant="contained" color="primary">
                    Update
                </Button>
            </form>
        </Container>
    );
};

export default UpdateComment;

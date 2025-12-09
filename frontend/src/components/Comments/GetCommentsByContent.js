import React, { useEffect, useState, useContext } from 'react';
import api from '../../services/api';
import {
    Container,
    Typography,
    List,
    ListItem,
    ListItemText,
    ListItemSecondaryAction,
    CircularProgress,
    IconButton
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import { Link } from 'react-router-dom';
import { AuthContext } from '../../contexts/AuthContext';

const GetCommentsByContent = ({ contentId }) => {
    const [comments, setComments] = useState([]);
    const [loading, setLoading] = useState(true);
    const { auth } = useContext(AuthContext);
    const isAdmin = auth?.role === 'ROLE_ADMIN';

    useEffect(() => {
        const fetchComments = async () => {
            try {
                const response = await api.get(`/comments/content/${contentId}`);
                const fetchedComments = response.data?.data?.content || [];
                setComments(fetchedComments);
            } catch (error) {
                console.error(error);
                alert('Failed to fetch comments');
            } finally {
                setLoading(false);
            }
        };

        fetchComments();
    }, [contentId]);

    return (
        <Container>
            <Typography variant='h6' gutterBottom>
                Comments for Content ID: {contentId}
            </Typography>

            {loading ? (
                <CircularProgress />
            ) : comments.length > 0 ? (
                <List>
                    {comments.map((comment) => (
                        <ListItem key={comment.id} divider>
                            <ListItemText
                                primary={comment.text}
                                secondary={
                                    <>
                                        <strong>Username:</strong> {comment.username} <br />
                                        <strong>Created At:</strong> {comment.createdAt}
                                    </>
                                }
                            />
                            {isAdmin && (
                                <ListItemSecondaryAction>
                                    <IconButton
                                        edge='end'
                                        aria-label='edit'
                                        component={Link}
                                        to={`/update-comment/${comment.id}`}
                                        sx={{ marginRight: 1 }}
                                    >
                                        <EditIcon />
                                    </IconButton>
                                    <IconButton
                                        edge='end'
                                        aria-label='delete'
                                        component={Link}
                                        to={`/delete-comment/${comment.id}`}
                                    >
                                        <DeleteIcon />
                                    </IconButton>
                                </ListItemSecondaryAction>
                            )}
                        </ListItem>
                    ))}
                </List>
            ) : (
                <Typography>No comments found.</Typography>
            )}
        </Container>
    );
};

export default GetCommentsByContent;

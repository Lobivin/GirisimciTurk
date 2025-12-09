import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { Container, Typography, List, ListItem, ListItemText, Button } from '@mui/material';
import { AuthContext } from '../contexts/AuthContext';

const Dashboard = () => {
    const { auth,logout} = useContext(AuthContext);
    const isAdmin = auth?.role === 'ROLE_ADMIN';

    return (
        <Container>
            <Typography variant='h4' gutterBottom>
               Girişimci Türk Dashboard
            </Typography>
            <List>
                <ListItem button component={Link} to='/categories'>
                    <ListItemText primary='View All Categories' />
                </ListItem>
                <ListItem button component={Link} to='/contents'>
                    <ListItemText primary='View All Contents' />
                </ListItem>
                <ListItem button component={Link} to='/create-comment'>
                    <ListItemText primary='Create Comment' />
                </ListItem>
                <ListItem button component={Link} to='/purchase-content'>
                    <ListItemText primary='Purchase Content' />
                </ListItem>
                <ListItem button component={Link} to='/my-purchases'>
                    <ListItemText primary='My Purchases' />
                </ListItem>

                {isAdmin && (
                    <>
                        <ListItem button component={Link} to='/create-category'>
                            <ListItemText primary='Create Category' />
                        </ListItem>
                        <ListItem button component={Link} to='/create-content'>
                            <ListItemText primary='Create Content' />
                        </ListItem>
                    </>
                )}
            </List>
            <Button variant='contained' color='secondary' onClick={logout}>
                Logout
            </Button>
        </Container>
    );
};

export default Dashboard;

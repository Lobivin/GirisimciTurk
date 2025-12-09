import React from 'react';
import { Container, Typography } from '@mui/material';

const Unauthorized = () => {
    return (
        <Container>
            <Typography variant='h4' gutterBottom>
                403 - Unauthorized
            </Typography>
        </Container>
    );
};

export default Unauthorized;

import React, { useEffect, useState } from 'react';
import api from '../../services/api';
import { Container, Typography, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, TablePagination, Button } from '@mui/material';

const GetMyPurchases = () => {
    const [purchases, setPurchases] = useState([]);
    const [page, setPage] = useState(0);
    const [size, setSize] = useState(10);
    const [total, setTotal] = useState(0);

    useEffect(() => {
        const fetchPurchases = async () => {
            try {
                const response = await api.get(`/purchases?page=${page}&size=${size}`);
                console.log('API Response:', response.data);
                setPurchases(Array.isArray(response.data.data.content) ? response.data.data.content : []);
                setTotal(response.data.data.totalElements || 0);
            } catch (error) {
                console.error(error);
                alert('Failed to fetch purchases');
            }
        };
        fetchPurchases();
    }, [page, size]);

    const handleChangePage = (event, newPage) => {
        setPage(newPage);
    };

    const handleChangeRowsPerPage = (event) => {
        setSize(parseInt(event.target.value, 10));
        setPage(0);
    };

    const handlePurchaseStart = async (contentId) => {
        try {
            const response = await api.post('/purchases/paytr', { contentId });
            alert('Purchase process started: ' + response.data.message);
        } catch (error) {
            console.error(error);
            alert('Failed to start the purchase process');
        }
    };

    return (
        <Container>
            <Typography variant='h4' gutterBottom>
                My Purchases
            </Typography>
            <TableContainer component={Paper}>
                <Table>
                    <TableHead>
                        <TableRow>
                            <TableCell>ID</TableCell>
                            <TableCell>Content ID</TableCell>
                            <TableCell>Purchase Date</TableCell>
                            <TableCell>Actions</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {Array.isArray(purchases) && purchases.length > 0 ? (
                            purchases.map((purchase) => (
                                <TableRow key={purchase.id}>
                                    <TableCell>{purchase.id}</TableCell>
                                    <TableCell>{purchase.contentId}</TableCell>
                                    <TableCell>{new Date(purchase.purchasedAt).toLocaleString()}</TableCell>
                                    <TableCell>
                                        <Button
                                            variant='outlined'
                                            color='primary'
                                            component='a'
                                            href={`/update-purchase/${purchase.id}`}
                                            style={{ marginRight: '8px' }}
                                        >
                                            Update
                                        </Button>
                                        <Button
                                            variant='outlined'
                                            color='secondary'
                                            component='a'
                                            href={`/delete-purchase/${purchase.id}`}
                                            style={{ marginRight: '8px' }}
                                        >
                                            Delete
                                        </Button>
                                        <Button
                                            variant='contained'
                                            color='success'
                                            onClick={() => handlePurchaseStart(purchase.contentId)}
                                        >
                                            Buy
                                        </Button>
                                    </TableCell>
                                </TableRow>
                            ))
                        ) : (
                            <TableRow>
                                <TableCell colSpan={4} align="center">
                                    No Purchases Found
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </TableContainer>
            <TablePagination
                component='div'
                count={total}
                page={page}
                onPageChange={handleChangePage}
                rowsPerPage={size}
                onRowsPerPageChange={handleChangeRowsPerPage}
                rowsPerPageOptions={[5, 10, 25]}
            />
        </Container>
    );
};

export default GetMyPurchases;
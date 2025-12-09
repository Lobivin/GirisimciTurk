import React, { useEffect, useState, useContext } from 'react';
import api from '../../services/api';
import {
    Container,
    Typography,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Paper,
    Button,
    TablePagination
} from '@mui/material';
import { Link } from 'react-router-dom';
import GetCommentsByContent from '../Comments/GetCommentsByContent';
import { AuthContext } from '../../contexts/AuthContext';

const GetAllContents = () => {
    const [contents, setContents] = useState([]);
    const [page, setPage] = useState(0);
    const [size, setSize] = useState(10);
    const [total, setTotal] = useState(0);
    const [selectedContentId, setSelectedContentId] = useState(null);
    const [showComments, setShowComments] = useState(false);
    const { auth } = useContext(AuthContext);
    const isAdmin = auth?.role === 'ROLE_ADMIN';

    useEffect(() => {
        const fetchContents = async () => {
            try {

                const response = await api.get(
                    `/contents?page=${page}&size=${size}&sortBy=id`
                );
                setContents(Array.isArray(response.data.content) ? response.data.content : []);
                setTotal(response.data.totalElements || 0);
            } catch (error) {
                console.error(error);
                alert('Failed to fetch contents');
            }
        };

        fetchContents();
    }, [page, size]);

    const handleChangePage = (event, newPage) => {
        setPage(newPage);
    };

    const handleChangeRowsPerPage = (event) => {
        setSize(parseInt(event.target.value, 10));
        setPage(0);
    };

    const handleShowComments = (contentId) => {
        if (selectedContentId === contentId) {
            setShowComments(false);
            setSelectedContentId(null);
        } else {
            setShowComments(true);
            setSelectedContentId(contentId);
        }
    };

    return (
        <Container>
            <Typography variant='h4' gutterBottom>
                All Contents
            </Typography>

            <TableContainer component={Paper}>
                <Table>
                    <TableHead>
                        <TableRow>
                            <TableCell>ID</TableCell>
                            <TableCell>Title</TableCell>
                            <TableCell>Description</TableCell>
                            <TableCell>Price</TableCell>
                            <TableCell>Categories</TableCell>
                            <TableCell>Actions</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {Array.isArray(contents) && contents.length > 0 ? (
                            contents.map((content) => (
                                <React.Fragment key={content.id}>
                                    <TableRow>
                                        <TableCell>{content.id}</TableCell>
                                        <TableCell>{content.title}</TableCell>
                                        <TableCell>{content.description}</TableCell>
                                        <TableCell>{content.price}</TableCell>
                                        <TableCell>
                                            {content.categoryRelationships && content.categoryRelationships.length > 0
                                                ? content.categoryRelationships.map((cat) => cat.id).join(', ')
                                                : 'No Category'}
                                        </TableCell>
                                        <TableCell>
                                            {isAdmin && (
                                                <>
                                                    <Button
                                                        variant='outlined'
                                                        color='primary'
                                                        component={Link}
                                                        to={`/update-content/${content.id}`}
                                                        style={{ marginRight: '8px' }}
                                                    >
                                                        Update
                                                    </Button>
                                                    <Button
                                                        variant='outlined'
                                                        color='secondary'
                                                        component={Link}
                                                        to={`/delete-content/${content.id}`}
                                                        style={{ marginRight: '8px' }}
                                                    >
                                                        Delete
                                                    </Button>
                                                </>
                                            )}
                                            <Button
                                                variant='outlined'
                                                color='info'
                                                onClick={() => handleShowComments(content.id)}
                                            >
                                                {selectedContentId === content.id && showComments
                                                    ? 'Hide Comments'
                                                    : 'Show Comments'}
                                            </Button>
                                        </TableCell>
                                    </TableRow>

                                    {selectedContentId === content.id && showComments && (
                                        <TableRow>
                                            <TableCell colSpan={6}>
                                                <GetCommentsByContent contentId={content.id} />
                                            </TableCell>
                                        </TableRow>
                                    )}
                                </React.Fragment>
                            ))
                        ) : (
                            <TableRow>
                                <TableCell colSpan={6} align='center'>
                                    No Content Found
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

export default GetAllContents;

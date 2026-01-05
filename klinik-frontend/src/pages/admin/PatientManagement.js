import React, { useState, useEffect } from 'react';
import {
    Box,
    Typography,
    Paper,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    TablePagination,
    Button,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    TextField,
    Grid,
    InputAdornment,
    Chip
} from '@mui/material';
import {
    Add,
    Search,
    Person,
    Phone,
    Email,
    CalendarToday
} from '@mui/icons-material';
import { userAPI } from '../../services/api';
import { toast } from 'react-toastify';
import { format } from 'date-fns';
import { id } from 'date-fns/locale';

const PatientManagement = () => {
    const [patients, setPatients] = useState([]);
    const [filteredPatients, setFilteredPatients] = useState([]);
    const [loading, setLoading] = useState(true);
    const [page, setPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(10);
    const [searchTerm, setSearchTerm] = useState('');

    // Dialog State
    const [openDialog, setOpenDialog] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        password: ''
    });

    useEffect(() => {
        loadPatients();
    }, []);

    useEffect(() => {
        handleSearch();
    }, [searchTerm, patients]);

    const loadPatients = async () => {
        try {
            const response = await userAPI.getPatients();
            setPatients(response.data);
            setLoading(false);
        } catch (error) {
            console.error('Error loading patients:', error);
            toast.error('Gagal memuat data pasien');
            setLoading(false);
        }
    };

    const handleSearch = () => {
        if (searchTerm === '') {
            setFilteredPatients(patients);
        } else {
            const filtered = patients.filter(p =>
                p.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
                p.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                p.phone.includes(searchTerm)
            );
            setFilteredPatients(filtered);
        }
        setPage(0);
    };

    const handleOpenDialog = () => {
        setFormData({ name: '', email: '', phone: '', password: '' });
        setOpenDialog(true);
    };

    const handleCloseDialog = () => {
        setOpenDialog(false);
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!formData.name || !formData.email || !formData.password || !formData.phone) {
            toast.error('Semua field wajib diisi');
            return;
        }

        try {
            await userAPI.createPatient(formData);
            toast.success('Akun pasien berhasil dibuat');
            handleCloseDialog();
            loadPatients();
        } catch (error) {
            console.error('Error creating patient:', error);
            toast.error(error.response?.data || 'Gagal membuat akun pasien');
        }
    };

    const handleChangePage = (event, newPage) => {
        setPage(newPage);
    };

    const handleChangeRowsPerPage = (event) => {
        setRowsPerPage(parseInt(event.target.value, 10));
        setPage(0);
    };

    if (loading) return <div className="p-8 text-center text-slate-500">Loading data pasien...</div>;

    return (
        <Box>
            {/* Header */}
            <Box sx={{ mb: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Box>
                    <Typography variant="h4" fontWeight="bold" gutterBottom color="primary.dark">
                        Manajemen Pasien
                    </Typography>
                    <Typography color="text.secondary">
                        Daftar akun pasien terdaftar & Buat akun baru
                    </Typography>
                </Box>
                <Button
                    variant="contained"
                    startIcon={<Add />}
                    onClick={handleOpenDialog}
                    sx={{ px: 3, py: 1 }}
                >
                    Tambah Pasien
                </Button>
            </Box>

            {/* Action Bar */}
            <Paper elevation={0} variant="outlined" sx={{ p: 2, mb: 3, bgcolor: '#f9fafb' }}>
                <TextField
                    placeholder="Cari nama, email, atau no hp..."
                    size="small"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    InputProps={{
                        startAdornment: <InputAdornment position="start"><Search fontSize="small" /></InputAdornment>
                    }}
                    sx={{ width: '100%', maxWidth: 400, bgcolor: 'white' }}
                />
            </Paper>

            {/* Table */}
            <Paper elevation={2} sx={{ borderRadius: 2, overflow: 'hidden' }}>
                <TableContainer>
                    <Table>
                        <TableHead>
                            <TableRow sx={{ bgcolor: 'primary.main' }}>
                                <TableCell sx={{ color: 'white' }}><strong>No</strong></TableCell>
                                <TableCell sx={{ color: 'white' }}><strong>Nama Pasien</strong></TableCell>
                                <TableCell sx={{ color: 'white' }}><strong>Kontak</strong></TableCell>
                                <TableCell sx={{ color: 'white' }}><strong>Tgl Daftar</strong></TableCell>
                                <TableCell sx={{ color: 'white' }}><strong>Status</strong></TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {filteredPatients
                                .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                                .map((patient, index) => (
                                    <TableRow key={patient.userId} hover>
                                        <TableCell>{(page * rowsPerPage) + index + 1}</TableCell>
                                        <TableCell>
                                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                                                <div className="p-2 bg-blue-50 rounded-full text-primary">
                                                    <Person fontSize="small" />
                                                </div>
                                                <div>
                                                    <Typography fontWeight="bold" variant="body2">{patient.username}</Typography>
                                                    <Typography variant="caption" color="text.secondary">ID: {patient.userId}</Typography>
                                                </div>
                                            </Box>
                                        </TableCell>
                                        <TableCell>
                                            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
                                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                                    <Email sx={{ fontSize: 16, color: 'text.secondary' }} />
                                                    <Typography variant="body2">{patient.email}</Typography>
                                                </Box>
                                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                                    <Phone sx={{ fontSize: 16, color: 'text.secondary' }} />
                                                    <Typography variant="body2">{patient.phone || '-'}</Typography>
                                                </Box>
                                            </Box>
                                        </TableCell>
                                        <TableCell>
                                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                                <CalendarToday sx={{ fontSize: 16, color: 'text.secondary' }} />
                                                <Typography variant="body2">
                                                    {format(new Date(patient.createdAt), 'dd MMM yyyy', { locale: id })}
                                                </Typography>
                                            </Box>
                                        </TableCell>
                                        <TableCell>
                                            <Chip
                                                label={patient.isActive ? 'Aktif' : 'Nonaktif'}
                                                color={patient.isActive ? 'success' : 'default'}
                                                size="small"
                                                variant="outlined"
                                            />
                                        </TableCell>
                                    </TableRow>
                                ))}
                            {filteredPatients.length === 0 && (
                                <TableRow>
                                    <TableCell colSpan={5} align="center" sx={{ py: 4, color: 'text.secondary' }}>
                                        Belum ada data pasien.
                                    </TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                </TableContainer>
                <TablePagination
                    component="div"
                    count={filteredPatients.length}
                    page={page}
                    onPageChange={handleChangePage}
                    rowsPerPage={rowsPerPage}
                    onRowsPerPageChange={handleChangeRowsPerPage}
                    rowsPerPageOptions={[5, 10, 25]}
                    labelRowsPerPage="Baris:"
                />
            </Paper>

            {/* Create Dialog */}
            <Dialog open={openDialog} onClose={handleCloseDialog} maxWidth="xs" fullWidth>
                <DialogTitle sx={{ borderBottom: 1, borderColor: 'divider' }}>
                    <Typography variant="h6" fontWeight="bold">Buat Akun Pasien</Typography>
                </DialogTitle>
                <form onSubmit={handleSubmit}>
                    <DialogContent sx={{ pt: 3 }}>
                        <Grid container spacing={2}>
                            <Grid item xs={12}>
                                <TextField
                                    fullWidth
                                    label="Nama Lengkap"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                />
                            </Grid>
                            <Grid item xs={12}>
                                <TextField
                                    fullWidth
                                    label="Email"
                                    name="email"
                                    type="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                />
                            </Grid>
                            <Grid item xs={12}>
                                <TextField
                                    fullWidth
                                    label="Nomor HP/WA"
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    required
                                />
                            </Grid>
                            <Grid item xs={12}>
                                <TextField
                                    fullWidth
                                    label="Password"
                                    name="password"
                                    type="password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    required
                                    helperText="Minimal 6 karakter"
                                />
                            </Grid>
                        </Grid>
                    </DialogContent>
                    <DialogActions sx={{ px: 3, pb: 2 }}>
                        <Button onClick={handleCloseDialog} color="inherit">Batal</Button>
                        <Button type="submit" variant="contained">Buat Akun</Button>
                    </DialogActions>
                </form>
            </Dialog>
        </Box>
    );
};

export default PatientManagement;

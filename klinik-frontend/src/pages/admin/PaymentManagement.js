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
    Button,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    TextField,
    IconButton,
    Grid,
    Autocomplete,
    Tab,
    Tabs,
    Chip
} from '@mui/material';
import {
    Add,
    Delete,
    Receipt,
    Visibility,
    History,
    Print
} from '@mui/icons-material';
import { bookingAPI, paymentAPI, medicineAPI } from '../../services/api';
import { toast } from 'react-toastify';
import { format } from 'date-fns';
import { id } from 'date-fns/locale';

const PaymentManagement = () => {
    const [tabValue, setTabValue] = useState(0);
    const [bookings, setBookings] = useState([]);
    const [payments, setPayments] = useState([]);
    const [medicines, setMedicines] = useState([]);
    const [loading, setLoading] = useState(true);

    // Dialog States
    const [openDialog, setOpenDialog] = useState(false);
    const [selectedBooking, setSelectedBooking] = useState(null);
    const [invoiceItems, setInvoiceItems] = useState([
        { description: 'Jasa Konsultasi Dokter', quantity: 1, price: 50000, medicineId: null, isMedicine: false }
    ]);

    // Detail Dialog
    const [openDetail, setOpenDetail] = useState(false);
    const [selectedPayment, setSelectedPayment] = useState(null);

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        setLoading(true);
        try {
            const [bookingsRes, paymentsRes, medicinesRes] = await Promise.all([
                bookingAPI.getAll(),
                paymentAPI.getAll(),
                medicineAPI.getAll()
            ]);

            const paidBookingIds = paymentsRes.data.map(p => p.bookingId);

            // Filter bookings: Must be 'Confirmed' and NOT in paidBookingIds
            const unpaid = bookingsRes.data.filter(b =>
                (b.status === 'Confirmed') && !paidBookingIds.includes(b.bookingId)
            );

            setBookings(unpaid);
            setPayments(paymentsRes.data);
            setMedicines(medicinesRes.data);
        } catch (error) {
            console.error('Error loading data:', error);
            toast.error('Gagal memuat data');
        } finally {
            setLoading(false);
        }
    };

    const handleOpenInvoice = (booking) => {
        setSelectedBooking(booking);
        // Reset items
        setInvoiceItems([
            { description: 'Jasa Konsultasi Dokter', quantity: 1, price: 50000, medicineId: null, isMedicine: false }
        ]);
        setOpenDialog(true);
    };

    const handleAddItem = () => {
        setInvoiceItems([...invoiceItems, { description: '', quantity: 1, price: 0, medicineId: null, isMedicine: false }]);
    };

    const handleRemoveItem = (index) => {
        const newItems = [...invoiceItems];
        newItems.splice(index, 1);
        setInvoiceItems(newItems);
    };

    const handleItemChange = (index, field, value) => {
        const newItems = [...invoiceItems];
        newItems[index][field] = value;

        // Auto update total (handled in logic or display)
        setInvoiceItems(newItems);
    };

    const handleMedicineSelect = (index, medicine) => {
        const newItems = [...invoiceItems];
        if (medicine) {
            newItems[index] = {
                ...newItems[index],
                description: medicine.name,
                price: medicine.sellingPrice,
                medicineId: medicine.medicineId,
                isMedicine: true
            };
        } else {
            // Clear if cleared
            newItems[index].medicineId = null;
        }
        setInvoiceItems(newItems);
    };

    const calculateTotal = () => {
        return invoiceItems.reduce((sum, item) => sum + (item.quantity * item.price), 0);
    };

    const handleSubmitPayment = async () => {
        if (!selectedBooking) return;

        // Validate items
        for (const item of invoiceItems) {
            if (!item.description || item.price < 0) {
                toast.error('Mohon lengkapi detail item pembayaran');
                return;
            }
            if (item.isMedicine && item.medicineId) {
                // Check stock client side (optional but good UX)
                const med = medicines.find(m => m.medicineId === item.medicineId);
                if (med && med.stock < item.quantity) {
                    toast.error(`Stok obat ${med.name} tidak cukup (Sisa: ${med.stock})`);
                    return;
                }
            }
        }

        try {
            const payload = {
                bookingId: selectedBooking.bookingId,
                paymentMethod: 'Cash', // Default for now
                items: invoiceItems.map(item => ({
                    description: item.description,
                    quantity: parseInt(item.quantity),
                    price: parseFloat(item.price),
                    medicineId: item.medicineId
                }))
            };

            await paymentAPI.create(payload);
            toast.success('Pembayaran Berhasil! Invoice dibuat.');
            setOpenDialog(false);
            loadData(); // Reload all lists
        } catch (error) {
            console.error('Payment error:', error);
            toast.error(error.response?.data?.message || 'Gagal memproses pembayaran');
        }
    };

    const handleViewDetail = (payment) => {
        setSelectedPayment(payment);
        setOpenDetail(true);
    };

    // --- Sub Components ---

    const UnpaidBookingsTable = () => (
        <TableContainer component={Paper} elevation={2} sx={{ borderRadius: 2 }}>
            <Table>
                <TableHead>
                    <TableRow sx={{ bgcolor: 'secondary.main' }}>
                        <TableCell sx={{ color: 'white' }}>ID Booking</TableCell>
                        <TableCell sx={{ color: 'white' }}>Pasien</TableCell>
                        <TableCell sx={{ color: 'white' }}>Dokter</TableCell>
                        <TableCell sx={{ color: 'white' }}>Tanggal</TableCell>
                        <TableCell sx={{ color: 'white' }} align="center">Aksi</TableCell>
                    </TableRow>
                </TableHead>
                <TableBody>
                    {bookings.length > 0 ? bookings.map((booking) => (
                        <TableRow key={booking.bookingId} hover>
                            <TableCell>#{booking.bookingId}</TableCell>
                            <TableCell>
                                <Typography fontWeight="bold">{booking.patientName}</Typography>
                                <Typography variant="caption">{booking.patientPhone}</Typography>
                            </TableCell>
                            <TableCell>{booking.doctor?.name}</TableCell>
                            <TableCell>{format(new Date(booking.bookingDate), 'dd MMM yyyy', { locale: id })}</TableCell>
                            <TableCell align="center">
                                <Button
                                    variant="contained"
                                    size="small"
                                    startIcon={<Receipt />}
                                    onClick={() => handleOpenInvoice(booking)}
                                >
                                    Buat Tagihan
                                </Button>
                            </TableCell>
                        </TableRow>
                    )) : (
                        <TableRow>
                            <TableCell colSpan={5} align="center" sx={{ py: 3, color: 'text.secondary' }}>
                                Tidak ada antrian pembayaran
                            </TableCell>
                        </TableRow>
                    )}
                </TableBody>
            </Table>
        </TableContainer>
    );

    const PaymentHistoryTable = () => (
        <TableContainer component={Paper} elevation={2} sx={{ borderRadius: 2 }}>
            <Table>
                <TableHead>
                    <TableRow sx={{ bgcolor: 'primary.main' }}>
                        <TableCell sx={{ color: 'white' }}>ID Invoice</TableCell>
                        <TableCell sx={{ color: 'white' }}>Tanggal</TableCell>
                        <TableCell sx={{ color: 'white' }}>Pasien</TableCell>
                        <TableCell sx={{ color: 'white' }}>Total</TableCell>
                        <TableCell sx={{ color: 'white' }}>Status</TableCell>
                        <TableCell sx={{ color: 'white' }} align="center">Aksi</TableCell>
                    </TableRow>
                </TableHead>
                <TableBody>
                    {payments.length > 0 ? payments.map((payment) => (
                        <TableRow key={payment.paymentId} hover>
                            <TableCell component="th" scope="row">INV-{payment.paymentId}</TableCell>
                            <TableCell>{format(new Date(payment.createdAt), 'dd MMM yyyy HH:mm', { locale: id })}</TableCell>
                            <TableCell>{payment.booking?.patientName}</TableCell>
                            <TableCell>Rp {payment.totalAmount.toLocaleString('id-ID')}</TableCell>
                            <TableCell>
                                <Chip label={payment.status} color="success" size="small" />
                            </TableCell>
                            <TableCell align="center">
                                <IconButton color="info" onClick={() => handleViewDetail(payment)}>
                                    <Visibility />
                                </IconButton>
                            </TableCell>
                        </TableRow>
                    )) : (
                        <TableRow>
                            <TableCell colSpan={6} align="center" sx={{ py: 3, color: 'text.secondary' }}>
                                Belum ada riwayat transaksi
                            </TableCell>
                        </TableRow>
                    )}
                </TableBody>
            </Table>
        </TableContainer>
    );

    return (
        <Box>
            <Typography variant="h4" fontWeight="bold" gutterBottom color="primary.dark">
                Kasir & Invoice
            </Typography>

            <Paper sx={{ mb: 3 }}>
                <Tabs value={tabValue} onChange={(e, v) => setTabValue(v)} centered variant="fullWidth">
                    <Tab icon={<Receipt />} label={`Antrian Bayar (${bookings.length})`} />
                    <Tab icon={<History />} label="Riwayat Transaksi" />
                </Tabs>
            </Paper>

            {loading ? (
                <Typography textAlign="center">Loading...</Typography>
            ) : (
                <Box>
                    {tabValue === 0 && <UnpaidBookingsTable />}
                    {tabValue === 1 && <PaymentHistoryTable />}
                </Box>
            )}

            {/* Invoice Generator Dialog */}
            <Dialog open={openDialog} onClose={() => setOpenDialog(false)} maxWidth="md" fullWidth>
                <DialogTitle>Buat Tagihan (Invoice)</DialogTitle>
                <DialogContent>
                    <Box sx={{ p: 2, bgcolor: '#f5f5f5', borderRadius: 2, mb: 3 }}>
                        <Typography variant="subtitle2" color="text.secondary">Info Pasien:</Typography>
                        <Typography variant="h6">{selectedBooking?.patientName}</Typography>
                        <Typography variant="body2">{selectedBooking?.doctor?.name} | {selectedBooking?.bookingDate && format(new Date(selectedBooking.bookingDate), 'dd MMM yyyy', { locale: id })}</Typography>
                    </Box>

                    <Typography variant="h6" gutterBottom>Item Pembayaran</Typography>
                    {invoiceItems.map((item, index) => (
                        <Grid container spacing={2} key={index} alignItems="center" sx={{ mb: 2 }}>
                            <Grid item xs={5}>
                                {item.isMedicine ? (
                                    <Autocomplete
                                        options={medicines}
                                        getOptionLabel={(option) => option.name}
                                        onChange={(e, val) => handleMedicineSelect(index, val)}
                                        renderInput={(params) => <TextField {...params} label="Pilih Obat" size="small" />}
                                    />
                                ) : (
                                    <TextField
                                        fullWidth
                                        label="Deskripsi"
                                        value={item.description}
                                        onChange={(e) => handleItemChange(index, 'description', e.target.value)}
                                        size="small"
                                    />
                                )}
                            </Grid>
                            <Grid item xs={2}>
                                <TextField
                                    type="number"
                                    label="Qty"
                                    value={item.quantity}
                                    onChange={(e) => handleItemChange(index, 'quantity', e.target.value)}
                                    size="small"
                                    fullWidth
                                />
                            </Grid>
                            <Grid item xs={3}>
                                <TextField
                                    type="number"
                                    label="Harga Satuan"
                                    value={item.price}
                                    onChange={(e) => handleItemChange(index, 'price', e.target.value)}
                                    size="small"
                                    fullWidth
                                    InputProps={{
                                        readOnly: item.isMedicine, // Lock price if medicine
                                    }}
                                />
                            </Grid>
                            <Grid item xs={1}>
                                <IconButton color="error" onClick={() => handleRemoveItem(index)}>
                                    <Delete />
                                </IconButton>
                            </Grid>
                            <Grid item xs={1}>
                                {!item.isMedicine && (
                                    <Button size="small" onClick={() => {
                                        const newItems = [...invoiceItems];
                                        newItems[index].isMedicine = true;
                                        newItems[index].description = '';
                                        newItems[index].price = 0;
                                        setInvoiceItems(newItems);
                                    }}>
                                        Cari Obat
                                    </Button>
                                )}
                            </Grid>
                        </Grid>
                    ))}

                    <Button startIcon={<Add />} onClick={handleAddItem} sx={{ mt: 1 }}>
                        Tambah Item Manual
                    </Button>

                    <Box sx={{ mt: 4, textAlign: 'right', borderTop: '1px solid #ddd', pt: 2 }}>
                        <Typography variant="h5" fontWeight="bold">Total: Rp {calculateTotal().toLocaleString('id-ID')}</Typography>
                    </Box>

                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setOpenDialog(false)}>Batal</Button>
                    <Button variant="contained" onClick={handleSubmitPayment} size="large">Proses Pembayaran</Button>
                </DialogActions>
            </Dialog>

            {/* Invoice Detail Dialog (Print View) */}
            <Dialog open={openDetail} onClose={() => setOpenDetail(false)} maxWidth="sm" fullWidth>
                <DialogTitle>Detail Transaksi</DialogTitle>
                <DialogContent>
                    {selectedPayment && (
                        <Box sx={{ border: '1px solid #eee', p: 3, borderRadius: 2 }}>
                            <Box sx={{ textAlign: 'center', mb: 3 }}>
                                <Typography variant="h6" fontWeight="bold">KLINIK SEHAT</Typography>
                                <Typography variant="caption">Jl. Kesehatan No. 123, Jakarta</Typography>
                                <Typography variant="caption" display="block">Telp: (021) 555-1234</Typography>
                            </Box>

                            <Grid container sx={{ mb: 2 }}>
                                <Grid item xs={6}>
                                    <Typography variant="caption" color="text.secondary">No. Invoice</Typography>
                                    <Typography variant="body2" fontWeight="bold">INV-{selectedPayment.paymentId}</Typography>
                                </Grid>
                                <Grid item xs={6} textAlign="right">
                                    <Typography variant="caption" color="text.secondary">Tanggal</Typography>
                                    <Typography variant="body2">{format(new Date(selectedPayment.createdAt), 'dd/MM/yyyy HH:mm')}</Typography>
                                </Grid>
                            </Grid>

                            <Box sx={{ mb: 2 }}>
                                <Typography variant="caption" color="text.secondary">Pasien</Typography>
                                <Typography variant="body2">{selectedPayment.booking?.patientName}</Typography>
                                <Typography variant="caption" color="text.secondary">Dokter</Typography>
                                <Typography variant="body2">{selectedPayment.booking?.doctor?.name}</Typography>
                            </Box>

                            <Table size="small" sx={{ mb: 2 }}>
                                <TableHead>
                                    <TableRow>
                                        <TableCell>Item</TableCell>
                                        <TableCell align="right">Qty</TableCell>
                                        <TableCell align="right">Total</TableCell>
                                    </TableRow>
                                </TableHead>
                                <TableBody>
                                    {selectedPayment.items?.map((item, idx) => (
                                        <TableRow key={idx}>
                                            <TableCell>{item.description}</TableCell>
                                            <TableCell align="right">{item.quantity}</TableCell>
                                            <TableCell align="right">{parseInt(item.total).toLocaleString('id-ID')}</TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>

                            <Box sx={{ borderTop: '2px dashed #ddd', pt: 2, mt: 2, display: 'flex', justifyContent: 'space-between' }}>
                                <Typography fontWeight="bold">TOTAL BAYAR</Typography>
                                <Typography fontWeight="bold" variant="h6">Rp {selectedPayment.totalAmount.toLocaleString('id-ID')}</Typography>
                            </Box>

                            <Box sx={{ textAlign: 'center', mt: 4 }}>
                                <Typography variant="caption" color="text.secondary">Terima Kasih atas Kunjungan Anda</Typography>
                            </Box>
                        </Box>
                    )}
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setOpenDetail(false)}>Tutup</Button>
                    <Button startIcon={<Print />} variant="contained" onClick={() => window.print()}>Cetak</Button>
                </DialogActions>
            </Dialog>
        </Box>
    );
};

export default PaymentManagement;

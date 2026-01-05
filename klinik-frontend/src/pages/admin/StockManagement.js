import React, { useState, useEffect } from 'react';
import {
    Container,
    Box,
    Typography,
    Paper,
    Tabs,
    Tab,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    TablePagination,
    IconButton,
    Button,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    TextField,
    Grid,
    MenuItem,
    Chip,
    InputAdornment,
    Autocomplete
} from '@mui/material';
import {
    Add,
    Visibility,
    Delete,
    ShoppingCart,
    TrendingUp,
    Remove,
    AttachMoney
} from '@mui/icons-material';
import { medicineAPI, purchaseAPI, salesAPI } from '../../services/api';
import { toast } from 'react-toastify';
import { format } from 'date-fns';
import { id } from 'date-fns/locale';

const StockManagement = () => {
    const [tabValue, setTabValue] = useState(0);
    const [purchases, setPurchases] = useState([]);
    const [sales, setSales] = useState([]);
    const [medicines, setMedicines] = useState([]);

    // Pagination
    const [purchasePage, setPurchasePage] = useState(0);
    const [purchaseRowsPerPage, setPurchaseRowsPerPage] = useState(5);
    const [salePage, setSalePage] = useState(0);
    const [saleRowsPerPage, setSaleRowsPerPage] = useState(5);

    // Dialogs
    const [openPurchaseDialog, setOpenPurchaseDialog] = useState(false);
    const [openSaleDialog, setOpenSaleDialog] = useState(false);

    // Forms
    const [purchaseForm, setPurchaseForm] = useState({
        supplierName: '',
        supplierPhone: '',
        purchaseDate: format(new Date(), 'yyyy-MM-dd'),
        notes: '',
        items: []
    });

    const [saleForm, setSaleForm] = useState({
        patientName: '',
        saleDate: format(new Date(), 'yyyy-MM-dd'),
        items: []
    });

    const [itemForm, setItemForm] = useState({
        medicineId: '',
        quantity: 1,
        pricePerUnit: 0
    });

    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        try {
            const [medicinesRes, purchasesRes, salesRes] = await Promise.all([
                medicineAPI.getAll(),
                purchaseAPI.getAll(),
                salesAPI.getAll()
            ]);

            setMedicines(medicinesRes.data);
            setPurchases(purchasesRes.data);
            setSales(salesRes.data);
            setLoading(false);
        } catch (error) {
            console.error('Error loading data:', error);
            toast.error('Gagal memuat data');
            setLoading(false);
        }
    };

    // === PURCHASE HANDLERS ===
    const handleOpenPurchaseDialog = () => {
        setPurchaseForm({
            supplierName: '', supplierPhone: '', purchaseDate: format(new Date(), 'yyyy-MM-dd'), notes: '', items: []
        });
        resetItemForm();
        setOpenPurchaseDialog(true);
    };

    const handleAddItemToPurchase = () => {
        if (!itemForm.medicineId) {
            toast.error('Silakan pilih obat terlebih dahulu');
            return;
        }
        if (itemForm.quantity <= 0) {
            toast.error('Jumlah pembelian harus lebih dari 0');
            return;
        }
        if (itemForm.pricePerUnit < 0) {
            toast.error('Harga beli tidak boleh negatif');
            return;
        }
        const med = medicines.find(m => m.medicineId === parseInt(itemForm.medicineId));
        const newItem = {
            medicineId: parseInt(itemForm.medicineId),
            medicineName: med.name,
            quantity: itemForm.quantity,
            pricePerUnit: itemForm.pricePerUnit,
            subtotal: itemForm.quantity * itemForm.pricePerUnit
        };
        setPurchaseForm(prev => ({ ...prev, items: [...prev.items, newItem] }));
        resetItemForm();
    };

    const handlePurchaseSubmit = async (e) => {
        e.preventDefault();
        if (!purchaseForm.supplierName) {
            toast.error('Nama supplier harus diisi');
            return;
        }
        if (purchaseForm.items.length === 0) {
            toast.error('Daftar item pembelian masih kosong');
            return;
        }
        try {
            const payload = {
                ...purchaseForm,
                details: purchaseForm.items.map(item => ({
                    medicineId: item.medicineId,
                    quantity: item.quantity,
                    pricePerUnit: item.pricePerUnit,
                    subtotal: item.subtotal
                })),
                totalAmount: purchaseForm.items.reduce((sum, i) => sum + i.subtotal, 0)
            };
            await purchaseAPI.create(payload);
            toast.success('Pembelian berhasil disimpan');
            setOpenPurchaseDialog(false);
            loadData();
        } catch (err) {
            toast.error('Gagal menyimpan pembelian');
        }
    };

    // === SALE HANDLERS ===
    const handleOpenSaleDialog = () => {
        setSaleForm({ patientName: '', saleDate: format(new Date(), 'yyyy-MM-dd'), items: [] });
        resetItemForm();
        setOpenSaleDialog(true);
    };

    const handleAddItemToSale = () => {
        if (!itemForm.medicineId || itemForm.quantity <= 0) {
            toast.error('Pilih obat dan jumlah');
            return;
        }
        const med = medicines.find(m => m.medicineId === parseInt(itemForm.medicineId));
        if (med.stock < itemForm.quantity) {
            toast.error(`Stok tidak cukup! Sisa: ${med.stock}`);
            return;
        }
        const newItem = {
            medicineId: parseInt(itemForm.medicineId),
            medicineName: med.name,
            quantity: itemForm.quantity,
            pricePerUnit: itemForm.pricePerUnit,
            subtotal: itemForm.quantity * itemForm.pricePerUnit
        };
        setSaleForm(prev => ({ ...prev, items: [...prev.items, newItem] }));
        resetItemForm();
    };

    const handleSaleSubmit = async (e) => {
        e.preventDefault();
        try {
            const payload = {
                ...saleForm,
                totalAmount: saleForm.items.reduce((sum, i) => sum + i.subtotal, 0)
            };
            await salesAPI.create(payload);
            toast.success('Penjualan berhasil disimpan');
            setOpenSaleDialog(false);
            loadData();
        } catch (err) {
            toast.error('Gagal menyimpan penjualan');
        }
    };

    // === COMMON HANDLERS ===
    const resetItemForm = () => setItemForm({ medicineId: '', quantity: 1, pricePerUnit: 0 });

    const handleItemFormChange = (e) => {
        const { name, value } = e.target;
        if (name === 'medicineId') {
            const med = medicines.find(m => m.medicineId === parseInt(value));
            const price = openPurchaseDialog ? med?.purchasePrice : med?.sellingPrice;
            setItemForm(prev => ({ ...prev, medicineId: value, pricePerUnit: price || 0 }));
        } else {
            setItemForm(prev => ({ ...prev, [name]: parseFloat(value) || 0 }));
        }
    };

    if (loading) return <Box sx={{ p: 4 }}>Loading...</Box>;

    return (
        <Box>
            <Box sx={{ mb: 4 }}>
                <Typography variant="h4" fontWeight="bold" gutterBottom color="primary.dark">
                    Manajemen Stok
                </Typography>
                <Typography color="text.secondary">
                    Monitor keluar masuk barang (Pembelian & Penjualan)
                </Typography>
            </Box>

            <Paper elevation={2} sx={{ mb: 3, borderRadius: 2 }}>
                <Tabs value={tabValue} onChange={(e, v) => setTabValue(v)} sx={{ px: 2, borderBottom: 1, borderColor: 'divider' }}>
                    <Tab label="Pembelian (Masuk)" icon={<ShoppingCart />} iconPosition="start" />
                    <Tab label="Penjualan (Keluar)" icon={<TrendingUp />} iconPosition="start" />
                </Tabs>

                <Box sx={{ p: 3 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'flex-end', mb: 2 }}>
                        {tabValue === 0 ? (
                            <Button variant="contained" startIcon={<Add />} onClick={handleOpenPurchaseDialog}>
                                Pembelian Baru
                            </Button>
                        ) : (
                            <Button variant="contained" color="secondary" startIcon={<Add />} onClick={handleOpenSaleDialog}>
                                Penjualan Baru
                            </Button>
                        )}
                    </Box>

                    {/* Tables */}
                    <TableContainer>
                        <Table size="medium">
                            <TableHead>
                                <TableRow sx={{ bgcolor: tabValue === 0 ? 'primary.light' : 'secondary.light' }}>
                                    <TableCell sx={{ color: 'white' }}>ID</TableCell>
                                    <TableCell sx={{ color: 'white' }}>Tanggal</TableCell>
                                    <TableCell sx={{ color: 'white' }}>{tabValue === 0 ? 'Supplier' : 'Pasien'}</TableCell>
                                    <TableCell sx={{ color: 'white' }} align="right">Total</TableCell>
                                    <TableCell sx={{ color: 'white' }} align="right">Item</TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {(tabValue === 0 ? purchases : sales)
                                    .slice(
                                        (tabValue === 0 ? purchasePage : salePage) * (tabValue === 0 ? purchaseRowsPerPage : saleRowsPerPage),
                                        (tabValue === 0 ? purchasePage : salePage) * (tabValue === 0 ? purchaseRowsPerPage : saleRowsPerPage) + (tabValue === 0 ? purchaseRowsPerPage : saleRowsPerPage)
                                    )
                                    .map(row => (
                                        <TableRow key={row.purchaseId || row.saleId} hover>
                                            <TableCell>#{row.purchaseId || row.saleId}</TableCell>
                                            <TableCell>{format(new Date(row.purchaseDate || row.saleDate), 'dd MMM yyyy', { locale: id })}</TableCell>
                                            <TableCell>{row.supplierName || row.patientName || '-'}</TableCell>
                                            <TableCell align="right">
                                                <Typography fontWeight="bold" color={tabValue === 0 ? 'error.main' : 'success.main'}>
                                                    Rp {row.totalAmount.toLocaleString('id-ID')}
                                                </Typography>
                                            </TableCell>
                                            <TableCell align="right">{row.items?.length || 0} Item</TableCell>
                                        </TableRow>
                                    ))}
                            </TableBody>
                        </Table>
                    </TableContainer>
                </Box>
            </Paper>

            {/* Purchase Dialog */}
            <Dialog open={openPurchaseDialog} onClose={() => setOpenPurchaseDialog(false)} maxWidth="md" fullWidth>
                <DialogTitle>Catat Pembelian Baru</DialogTitle>
                <DialogContent dividers>
                    <Grid container spacing={2}>
                        <Grid item xs={6}><TextField fullWidth label="Supplier" value={purchaseForm.supplierName} onChange={e => setPurchaseForm({ ...purchaseForm, supplierName: e.target.value })} /></Grid>
                        <Grid item xs={6}><TextField fullWidth type="date" label="Tanggal" value={purchaseForm.purchaseDate} onChange={e => setPurchaseForm({ ...purchaseForm, purchaseDate: e.target.value })} InputLabelProps={{ shrink: true }} /></Grid>

                        <Grid item xs={12}><Box sx={{ my: 1, borderTop: '1px dashed #ccc' }} /></Grid>

                        <Grid item xs={12}>
                            <Autocomplete
                                id="medicine-autocomplete"
                                options={medicines}
                                getOptionLabel={(option) => `${option.name} (Stok: ${option.stock})`}
                                isOptionEqualToValue={(option, value) => option.medicineId === value.medicineId}
                                value={medicines.find(m => m.medicineId === itemForm.medicineId) || null}
                                onChange={(event, newValue) => {
                                    if (newValue) {
                                        const price = openPurchaseDialog ? newValue.purchasePrice : newValue.sellingPrice;
                                        setItemForm(prev => ({
                                            ...prev,
                                            medicineId: newValue.medicineId,
                                            pricePerUnit: price || 0
                                        }));
                                    } else {
                                        setItemForm(prev => ({ ...prev, medicineId: '', pricePerUnit: 0 }));
                                    }
                                }}
                                noOptionsText="Tidak ada data obat found"
                                renderInput={(params) => (
                                    <TextField
                                        {...params}
                                        label="Cari & Pilih Obat"
                                        placeholder="Ketik nama obat..."
                                        helperText={`Total database obat: ${medicines.length} item`}
                                    />
                                )}
                            />
                        </Grid>
                        <Grid item xs={5}><TextField fullWidth type="number" label="Jumlah (Qty)" name="quantity" value={itemForm.quantity} onChange={handleItemFormChange} /></Grid>
                        <Grid item xs={5}><TextField fullWidth type="number" label="Harga Beli Satuan" name="pricePerUnit" value={itemForm.pricePerUnit} onChange={handleItemFormChange} /></Grid>
                        <Grid item xs={2}>
                            <Button variant="contained" fullWidth sx={{ height: '100%' }} onClick={handleAddItemToPurchase}>
                                <Add />
                            </Button>
                        </Grid>

                        <Grid item xs={12}>
                            {purchaseForm.items.map((it, idx) => (
                                <Typography key={idx} variant="body2">• {it.medicineName} x {it.quantity} @ {it.pricePerUnit} = {it.subtotal}</Typography>
                            ))}
                        </Grid>
                    </Grid>
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setOpenPurchaseDialog(false)}>Batal</Button>
                    <Button variant="contained" onClick={handlePurchaseSubmit}>Simpan</Button>
                </DialogActions>
            </Dialog>

            {/* Sale Dialog */}
            <Dialog open={openSaleDialog} onClose={() => setOpenSaleDialog(false)} maxWidth="md" fullWidth>
                <DialogTitle>Catat Penjualan Baru</DialogTitle>
                <DialogContent dividers>
                    <Grid container spacing={2}>
                        <Grid item xs={6}><TextField fullWidth label="Nama Pasien" value={saleForm.patientName} onChange={e => setSaleForm({ ...saleForm, patientName: e.target.value })} /></Grid>
                        <Grid item xs={6}><TextField fullWidth type="date" label="Tanggal" value={saleForm.saleDate} onChange={e => setSaleForm({ ...saleForm, saleDate: e.target.value })} InputLabelProps={{ shrink: true }} /></Grid>

                        <Grid item xs={12}><Box sx={{ my: 1, borderTop: '1px dashed #ccc' }} /></Grid>

                        <Grid item xs={5}>
                            <TextField select fullWidth label="Obat" name="medicineId" value={itemForm.medicineId} onChange={handleItemFormChange}>
                                {medicines.map(m => (<MenuItem key={m.medicineId} value={m.medicineId}>{m.name} (Stok: {m.stock})</MenuItem>))}
                            </TextField>
                        </Grid>
                        <Grid item xs={3}><TextField fullWidth type="number" label="Qty" name="quantity" value={itemForm.quantity} onChange={handleItemFormChange} /></Grid>
                        <Grid item xs={3}><TextField fullWidth type="number" label="Harga Jual" name="pricePerUnit" value={itemForm.pricePerUnit} disabled /></Grid>
                        <Grid item xs={1}><Button variant="outlined" sx={{ height: '100%' }} onClick={handleAddItemToSale}><Add /></Button></Grid>

                        <Grid item xs={12}>
                            {saleForm.items.map((it, idx) => (
                                <Typography key={idx} variant="body2">• {it.medicineName} x {it.quantity} @ {it.pricePerUnit} = {it.subtotal}</Typography>
                            ))}
                        </Grid>
                    </Grid>
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setOpenSaleDialog(false)}>Batal</Button>
                    <Button variant="contained" color="secondary" onClick={handleSaleSubmit}>Simpan</Button>
                </DialogActions>
            </Dialog>
        </Box>
    );
};

export default StockManagement;

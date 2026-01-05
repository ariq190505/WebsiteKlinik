import React, { useState, useEffect } from 'react';
import {
  Container,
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
  IconButton,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Grid,
  Chip,
  InputAdornment
} from '@mui/material';
import {
  Add,
  Edit,
  Delete,
  Search,
  Warning,
  Medication
} from '@mui/icons-material';
import { medicineAPI } from '../../services/api';
import { toast } from 'react-toastify';

const MedicineManagement = () => {
  const [medicines, setMedicines] = useState([]);
  const [filteredMedicines, setFilteredMedicines] = useState([]);
  const [openDialog, setOpenDialog] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);

  const [formData, setFormData] = useState({
    medicineId: '',
    name: '',
    category: '',
    unit: '',
    stock: 0,
    minStock: 0,
    purchasePrice: 0,
    sellingPrice: 0
  });

  useEffect(() => {
    loadMedicines();
  }, []);

  useEffect(() => {
    handleSearch();
  }, [searchTerm, medicines]);

  const loadMedicines = async () => {
    try {
      const response = await medicineAPI.getAll();
      setMedicines(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error loading medicines:', error);
      toast.error('Gagal memuat data obat');
      setLoading(false);
    }
  };

  const handleSearch = () => {
    if (searchTerm === '') {
      setFilteredMedicines(medicines);
    } else {
      const filtered = medicines.filter(med =>
        med.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        med.category.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredMedicines(filtered);
    }
    setPage(0);
  };

  const handleOpenDialog = (medicine = null) => {
    if (medicine) {
      setEditMode(true);
      setFormData(medicine);
    } else {
      setEditMode(false);
      setFormData({
        medicineId: '',
        name: '',
        category: '',
        unit: '',
        stock: 0,
        minStock: 0,
        purchasePrice: 0,
        sellingPrice: 0
      });
    }
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setEditMode(false);
    setFormData({
      medicineId: '',
      name: '',
      category: '',
      unit: '',
      stock: 0,
      minStock: 0,
      purchasePrice: 0,
      sellingPrice: 0
    });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: ['stock', 'minStock', 'purchasePrice', 'sellingPrice'].includes(name)
        ? parseFloat(value) || 0
        : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name || !formData.category || !formData.unit) {
      toast.error('Mohon lengkapi semua field yang wajib diisi');
      return;
    }

    try {
      if (editMode) {
        await medicineAPI.update(formData.medicineId, formData);
        toast.success('Obat berhasil diupdate');
      } else {
        // Exclude medicineId for creation
        const { medicineId, ...payload } = formData;
        await medicineAPI.create(payload);
        toast.success('Obat berhasil ditambahkan');
      }
      loadMedicines();
      handleCloseDialog();
    } catch (error) {
      console.error('Error saving medicine:', error);
      let errorMsg = error.response?.data?.message || error.response?.data || error.message || 'Gagal menyimpan data obat';

      // Simplify database errors
      if (typeof errorMsg === 'string' && (errorMsg.includes('Microsoft.EntityFrameworkCore') || errorMsg.includes('SqlException'))) {
        errorMsg = 'Gagal menyimpan: Terjadi kesalahan koneksi Database (SQL Error).';
      }

      toast.error(errorMsg);
    }
  };

  const handleDelete = async (medicineId) => {
    if (window.confirm('Yakin ingin menghapus obat ini?')) {
      try {
        await medicineAPI.delete(medicineId);
        toast.success('Obat berhasil dihapus');
        loadMedicines();
      } catch (error) {
        console.error('Error deleting medicine:', error);
        toast.error('Gagal menghapus obat');
      }
    }
  };

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const isLowStock = (medicine) => {
    return medicine.stock <= medicine.minStock;
  };

  if (loading) {
    return <Box sx={{ p: 4 }}><Typography>Loading data...</Typography></Box>;
  }

  return (
    <Box>
      {/* Header */}
      <Box sx={{ mb: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Box>
          <Typography variant="h4" fontWeight="bold" gutterBottom color="primary.dark">
            Manajemen Obat
          </Typography>
          <Typography color="text.secondary">
            Kelola data obat dan inventaris
          </Typography>
        </Box>
        <Button
          variant="contained"
          startIcon={<Add />}
          onClick={() => handleOpenDialog()}
          sx={{ px: 3, py: 1 }}
        >
          Tambah Obat
        </Button>
      </Box>

      {/* Action Bar */}
      <Paper elevation={0} variant="outlined" sx={{ p: 2, mb: 3, bgcolor: '#f9fafb' }}>
        <TextField
          placeholder="Cari nama obat atau kategori..."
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
                <TableCell sx={{ color: 'white' }}><strong>Nama Obat</strong></TableCell>
                <TableCell sx={{ color: 'white' }}><strong>Kategori</strong></TableCell>
                <TableCell sx={{ color: 'white' }}><strong>Satuan</strong></TableCell>
                <TableCell sx={{ color: 'white' }} align="right"><strong>Stok</strong></TableCell>
                <TableCell sx={{ color: 'white' }} align="right"><strong>H. Beli</strong></TableCell>
                <TableCell sx={{ color: 'white' }} align="right"><strong>H. Jual</strong></TableCell>
                <TableCell sx={{ color: 'white' }} align="center"><strong>Aksi</strong></TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredMedicines
                .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                .map((medicine, index) => (
                  <TableRow
                    key={medicine.medicineId}
                    hover
                    sx={{
                      bgcolor: isLowStock(medicine) ? '#fff3e0' : 'inherit'
                    }}
                  >
                    <TableCell>{(page * rowsPerPage) + index + 1}</TableCell>
                    <TableCell>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Medication fontSize="small" color="primary" />
                        <Box>
                          <Typography variant="body2" fontWeight="bold">
                            {medicine.name}
                          </Typography>
                          {isLowStock(medicine) && (
                            <Typography variant="caption" color="error" fontWeight="bold">
                              Low Stock
                            </Typography>
                          )}
                        </Box>
                      </Box>
                    </TableCell>
                    <TableCell>{medicine.category}</TableCell>
                    <TableCell>{medicine.unit}</TableCell>
                    <TableCell align="right">
                      <Typography
                        variant="body2"
                        fontWeight="bold"
                        color={isLowStock(medicine) ? 'error' : 'inherit'}
                      >
                        {medicine.stock}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        Min: {medicine.minStock}
                      </Typography>
                    </TableCell>
                    <TableCell align="right">
                      Rp {medicine.purchasePrice.toLocaleString('id-ID')}
                    </TableCell>
                    <TableCell align="right">
                      Rp {medicine.sellingPrice.toLocaleString('id-ID')}
                    </TableCell>
                    <TableCell align="center">
                      <Box sx={{ display: 'flex', justifyContent: 'center', gap: 1 }}>
                        <IconButton
                          size="small"
                          color="primary"
                          onClick={() => handleOpenDialog(medicine)}
                          sx={{ bgcolor: 'primary.lighter' }}
                        >
                          <Edit fontSize="small" />
                        </IconButton>
                        <IconButton
                          size="small"
                          color="error"
                          onClick={() => handleDelete(medicine.medicineId)}
                          sx={{ bgcolor: 'error.lighter' }}
                        >
                          <Delete fontSize="small" />
                        </IconButton>
                      </Box>
                    </TableCell>
                  </TableRow>
                ))}
            </TableBody>
          </Table>
        </TableContainer>

        <TablePagination
          component="div"
          count={filteredMedicines.length}
          page={page}
          onPageChange={handleChangePage}
          rowsPerPage={rowsPerPage}
          onRowsPerPageChange={handleChangeRowsPerPage}
          rowsPerPageOptions={[5, 10, 25, 50]}
          labelRowsPerPage="Baris:"
        />
      </Paper>

      {/* Add/Edit Dialog */}
      <Dialog
        open={openDialog}
        onClose={handleCloseDialog}
        maxWidth="md"
        fullWidth
        PaperProps={{ sx: { borderRadius: 2 } }}
      >
        <DialogTitle sx={{ borderBottom: 1, borderColor: 'divider', pb: 2 }}>
          <Typography variant="h6" fontWeight="bold">
            {editMode ? 'Edit Obat' : 'Tambah Obat Baru'}
          </Typography>
        </DialogTitle>

        <form onSubmit={handleSubmit}>
          <DialogContent sx={{ py: 3 }}>
            <Grid container spacing={3}>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Nama Obat"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                />
              </Grid>

              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Kategori"
                  name="category"
                  required
                  value={formData.category}
                  onChange={handleChange}
                  placeholder="e.g. Tablet, Sirup"
                />
              </Grid>

              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Satuan"
                  name="unit"
                  required
                  value={formData.unit}
                  onChange={handleChange}
                  placeholder="e.g. Strip, Botol"
                />
              </Grid>

              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Stok Awal"
                  name="stock"
                  type="number"
                  required
                  value={formData.stock}
                  onChange={handleChange}
                  disabled={editMode} // Prevent stock edit directly here if preferred
                  inputProps={{ min: 0 }}
                />
                {editMode && <Typography variant="caption" color="text.secondary">Edit stok melalui menu Stok Management</Typography>}
              </Grid>

              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Stok Minimum (Alert)"
                  name="minStock"
                  type="number"
                  required
                  value={formData.minStock}
                  onChange={handleChange}
                  inputProps={{ min: 0 }}
                />
              </Grid>

              <Grid item xs={12} md={6}>
                {/* Spacer or additional field */}
              </Grid>

              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Harga Beli"
                  name="purchasePrice"
                  type="number"
                  required
                  value={formData.purchasePrice}
                  onChange={handleChange}
                  InputProps={{
                    startAdornment: <InputAdornment position="start">Rp</InputAdornment>,
                  }}
                />
              </Grid>

              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Harga Jual"
                  name="sellingPrice"
                  type="number"
                  required
                  value={formData.sellingPrice}
                  onChange={handleChange}
                  InputProps={{
                    startAdornment: <InputAdornment position="start">Rp</InputAdornment>,
                  }}
                />
              </Grid>
            </Grid>
          </DialogContent>

          <DialogActions sx={{ px: 3, pb: 2 }}>
            <Button onClick={handleCloseDialog} color="inherit">
              Batal
            </Button>
            <Button type="submit" variant="contained">
              Simpan
            </Button>
          </DialogActions>
        </form>
      </Dialog>
    </Box>
  );
};

export default MedicineManagement;
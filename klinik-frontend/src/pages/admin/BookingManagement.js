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
  Chip,
  IconButton,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  MenuItem,
  FormControlLabel,
  Checkbox
} from '@mui/material';
import {
  CheckCircle,
  Cancel,
  Visibility,
  Delete,
  WhatsApp
} from '@mui/icons-material';
import { bookingAPI } from '../../services/api';
import { toast } from 'react-toastify';
import { format } from 'date-fns';
import { id } from 'date-fns/locale';

const BookingManagement = () => {
  const [bookings, setBookings] = useState([]);
  const [filteredBookings, setFilteredBookings] = useState([]);
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [openDialog, setOpenDialog] = useState(false);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [filterStatus, setFilterStatus] = useState('All');
  const [loading, setLoading] = useState(true);
  const [sendWA, setSendWA] = useState(true); // Default send WA on confirm

  useEffect(() => {
    loadBookings();
  }, []);

  useEffect(() => {
    filterBookings();
  }, [bookings, filterStatus]);

  const loadBookings = async () => {
    try {
      const response = await bookingAPI.getAll();
      setBookings(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error loading bookings:', error);
      toast.error('Gagal memuat data booking');
      setLoading(false);
    }
  };

  const filterBookings = () => {
    if (filterStatus === 'All') {
      setFilteredBookings(bookings);
    } else {
      setFilteredBookings(bookings.filter(b => b.status === filterStatus));
    }
    setPage(0);
  };

  const handleViewDetails = (booking) => {
    setSelectedBooking(booking);
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setSelectedBooking(null);
  };

  // WhatsApp Helper Function
  const sendWhatsAppConfirmation = (booking, status) => {
    if (!booking.patientPhone) return;

    let phone = booking.patientPhone.replace(/\D/g, '');
    if (phone.startsWith('0')) {
      phone = '62' + phone.substring(1);
    }

    let message = '';

    if (status === 'Confirmed') {
      message = `Halo ${booking.patientName}, 👋

Booking Anda di *Klinik Sehat* telah *TERKONFIRMASI*. ✅

📅 Tanggal: ${format(new Date(booking.bookingDate), 'dd MMMM yyyy', { locale: id })}
⏰ Jam: ${booking.bookingTime}
👨‍⚕️ Dokter: ${booking.doctor?.name || '-'}
🏥 Tipe: ${booking.bookingType === 'HomeCare' ? 'Home Care (Dokter ke Rumah)' : 'Datang ke Klinik'}
${booking.bookingType === 'HomeCare' ? `📍 Lokasi: ${booking.address}` : ''}

Mohon bersiap 15 menit sebelum jadwal.
Terima kasih dan semoga sehat selalu! 🙏`;
    } else if (status === 'Rejected') {
      message = `Halo ${booking.patientName},

Mohon maaf, booking Anda di Klinik Sehat untuk tanggal ${format(new Date(booking.bookingDate), 'dd MMMM yyyy', { locale: id })} jam ${booking.bookingTime} *BELUM DAPAT KAMI PROSES* saat ini. ❌

Silakan hubungi kami untuk penjadwalan ulang. Terima kasih.`;
    } else {
      // Generic message manual
      message = `Halo ${booking.patientName}, ini dari Klinik Sehat mengenai booking Anda pada tanggal ${format(new Date(booking.bookingDate), 'dd MMMM yyyy', { locale: id })}.`;
    }

    const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  const handleUpdateStatus = async (bookingId, newStatus) => {
    try {
      await bookingAPI.updateStatus(bookingId, newStatus);
      toast.success(`Booking ${newStatus === 'Confirmed' ? 'dikonfirmasi' : 'ditolak'}`);

      // Auto send WA if confirmed/rejected and selected
      if ((newStatus === 'Confirmed' || newStatus === 'Rejected') && sendWA) {
        // Need to find the booking object first since selectedBooking might be null if called from table
        const booking = bookings.find(b => b.bookingId === bookingId) || selectedBooking;
        if (booking) {
          sendWhatsAppConfirmation(booking, newStatus);
        }
      }

      loadBookings();
      handleCloseDialog();
    } catch (error) {
      console.error('Error updating booking:', error);
      toast.error('Gagal update status booking');
    }
  };

  const handleDelete = async (bookingId) => {
    if (window.confirm('Yakin ingin menghapus booking ini?')) {
      try {
        await bookingAPI.delete(bookingId);
        toast.success('Booking berhasil dihapus');
        loadBookings();
      } catch (error) {
        console.error('Error deleting booking:', error);
        toast.error('Gagal menghapus booking');
      }
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Pending': return 'warning';
      case 'Confirmed': return 'success';
      case 'Rejected': return 'error';
      case 'Completed': return 'info';
      default: return 'default';
    }
  };

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  if (loading) {
    return (
      <Box sx={{ p: 4 }}>
        <Typography>Loading data...</Typography>
      </Box>
    );
  }

  return (
    <Box>
      {/* Header */}
      <Box sx={{ mb: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Box>
          <Typography variant="h4" fontWeight="bold" gutterBottom color="primary.dark">
            Manajemen Booking
          </Typography>
          <Typography color="text.secondary">
            Kelola semua booking pasien
          </Typography>
        </Box>

        <TextField
          select
          label="Filter Status"
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          sx={{ minWidth: 200, bgcolor: 'white' }}
          size="small"
        >
          <MenuItem value="All">Semua Status</MenuItem>
          <MenuItem value="Pending">Pending</MenuItem>
          <MenuItem value="Confirmed">Confirmed</MenuItem>
          <MenuItem value="Rejected">Rejected</MenuItem>
          <MenuItem value="Completed">Completed</MenuItem>
        </TextField>
      </Box>

      {/* Table */}
      <Paper elevation={2} sx={{ borderRadius: 2, overflow: 'hidden' }}>
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow sx={{ bgcolor: 'primary.main' }}>
                <TableCell sx={{ color: 'white' }}><strong>ID</strong></TableCell>
                <TableCell sx={{ color: 'white' }}><strong>Nama Pasien</strong></TableCell>
                <TableCell sx={{ color: 'white' }}><strong>Dokter</strong></TableCell>
                <TableCell sx={{ color: 'white' }}><strong>Tanggal</strong></TableCell>
                <TableCell sx={{ color: 'white' }}><strong>Jam</strong></TableCell>
                <TableCell sx={{ color: 'white' }}><strong>Tipe</strong></TableCell>
                <TableCell sx={{ color: 'white' }}><strong>Status</strong></TableCell>
                <TableCell sx={{ color: 'white' }} align="center"><strong>Aksi</strong></TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredBookings.length > 0 ? (
                filteredBookings
                  .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                  .map((booking) => (
                    <TableRow key={booking.bookingId} hover>
                      <TableCell>#{booking.bookingId}</TableCell>
                      <TableCell>
                        <Typography variant="body2" fontWeight="600">
                          {booking.patientName}
                        </Typography>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                          <Typography variant="caption" color="text.secondary">
                            {booking.patientPhone}
                          </Typography>
                          <IconButton
                            size="small"
                            color="success"
                            onClick={(e) => {
                              e.stopPropagation();
                              sendWhatsAppConfirmation(booking, 'Manual');
                            }}
                            title="Chat WhatsApp"
                            sx={{ p: 0.5 }}
                          >
                            <WhatsApp sx={{ fontSize: 14 }} />
                          </IconButton>
                        </Box>
                      </TableCell>
                      <TableCell>{booking.doctor?.name || '-'}</TableCell>
                      <TableCell>
                        {format(new Date(booking.bookingDate), 'dd MMM yyyy', { locale: id })}
                      </TableCell>
                      <TableCell>{booking.bookingTime}</TableCell>
                      <TableCell>
                        <Chip
                          label={booking.bookingType === 'HomeCare' ? 'Home Care' : 'Klinik'}
                          size="small"
                          color={booking.bookingType === 'HomeCare' ? 'secondary' : 'default'}
                          variant="outlined"
                        />
                      </TableCell>
                      <TableCell>
                        <Chip
                          label={booking.status}
                          color={getStatusColor(booking.status)}
                          size="small"
                          sx={{ fontWeight: 600, minWidth: 80 }}
                        />
                      </TableCell>
                      <TableCell align="center">
                        <Box sx={{ display: 'flex', justifyContent: 'center', gap: 1 }}>
                          <IconButton
                            size="small"
                            color="info"
                            onClick={() => handleViewDetails(booking)}
                            title="Detail"
                            sx={{ bgcolor: 'info.lighter' }}
                          >
                            <Visibility fontSize="small" />
                          </IconButton>

                          {booking.status === 'Pending' && (
                            <>
                              <IconButton
                                size="small"
                                color="success"
                                onClick={() => handleUpdateStatus(booking.bookingId, 'Confirmed')}
                                title="Konfirmasi"
                                sx={{ bgcolor: 'success.lighter' }}
                              >
                                <CheckCircle fontSize="small" />
                              </IconButton>
                              <IconButton
                                size="small"
                                color="error"
                                onClick={() => handleUpdateStatus(booking.bookingId, 'Rejected')}
                                title="Tolak"
                                sx={{ bgcolor: 'error.lighter' }}
                              >
                                <Cancel fontSize="small" />
                              </IconButton>
                            </>
                          )}

                          <IconButton
                            size="small"
                            color="error"
                            onClick={() => handleDelete(booking.bookingId)}
                            title="Hapus"
                          >
                            <Delete fontSize="small" />
                          </IconButton>
                        </Box>
                      </TableCell>
                    </TableRow>
                  ))
              ) : (
                <TableRow>
                  <TableCell colSpan={7} align="center" sx={{ py: 3 }}>
                    <Typography color="text.secondary">Tidak ada data booking</Typography>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>

        <TablePagination
          component="div"
          count={filteredBookings.length}
          page={page}
          onPageChange={handleChangePage}
          rowsPerPage={rowsPerPage}
          onRowsPerPageChange={handleChangeRowsPerPage}
          rowsPerPageOptions={[5, 10, 25]}
          labelRowsPerPage="Baris:"
        />
      </Paper>

      {/* Detail Dialog */}
      <Dialog
        open={openDialog}
        onClose={handleCloseDialog}
        maxWidth="sm"
        fullWidth
        PaperProps={{ sx: { borderRadius: 2 } }}
      >
        <DialogTitle sx={{ borderBottom: 1, borderColor: 'divider', pb: 2 }}>
          <Typography variant="h6" fontWeight="bold">
            Detail Booking #{selectedBooking?.bookingId}
          </Typography>
        </DialogTitle>

        {selectedBooking && (
          <DialogContent sx={{ py: 3 }}>
            <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2 }}>
              <Box>
                <Typography variant="caption" color="text.secondary">Nama Pasien</Typography>
                <Typography variant="body1" fontWeight="bold">{selectedBooking.patientName}</Typography>
              </Box>
              <Box>
                <Typography variant="caption" color="text.secondary">Telepon</Typography>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Typography variant="body1">{selectedBooking.patientPhone}</Typography>
                  <IconButton
                    size="small"
                    color="success"
                    onClick={() => sendWhatsAppConfirmation(selectedBooking, 'Manual')}
                    sx={{ bgcolor: 'success.lighter', padding: 0.5 }}
                  >
                    <WhatsApp fontSize="small" />
                  </IconButton>
                </Box>
              </Box>
              <Box>
                <Typography variant="caption" color="text.secondary">Email</Typography>
                <Typography variant="body1">{selectedBooking.patientEmail || '-'}</Typography>
              </Box>
              <Box>
                <Typography variant="caption" color="text.secondary">Dokter</Typography>
                <Typography variant="body1" fontWeight="bold">
                  {selectedBooking.doctor?.name || '-'}
                </Typography>
              </Box>
              <Box>
                <Typography variant="caption" color="text.secondary">Jadwal</Typography>
                <Typography variant="body1">
                  {format(new Date(selectedBooking.bookingDate), 'dd MMM yyyy', { locale: id })}
                </Typography>
              </Box>
              <Box>
                <Typography variant="caption" color="text.secondary">Waktu</Typography>
                <Typography variant="body1">{selectedBooking.bookingTime}</Typography>
              </Box>
              <Box sx={{ gridColumn: 'span 2' }}>
                <Typography variant="caption" color="text.secondary">Tipe Kunjungan</Typography>
                <div className="flex items-center gap-2">
                  <Typography variant="body1" fontWeight="bold">
                    {selectedBooking.bookingType === 'HomeCare' ? 'Home Care (Panggil Dokter)' : 'Datang ke Klinik'}
                  </Typography>
                  {selectedBooking.bookingType === 'HomeCare' && <Chip label="Home Care" color="secondary" size="small" />}
                </div>
              </Box>

              {selectedBooking.bookingType === 'HomeCare' && (
                <Box sx={{ gridColumn: 'span 2' }}>
                  <Typography variant="caption" color="text.secondary">Alamat Rumah</Typography>
                  <Paper variant="outlined" sx={{ p: 1.5, bgcolor: '#fff3e0', mt: 0.5, borderColor: '#ffb74d' }}>
                    <div className="flex gap-2">
                      <span className="material-symbols-outlined text-orange-500 text-sm mt-0.5">location_on</span>
                      <Typography variant="body2" fontWeight="bold">
                        {selectedBooking.address || '-'}
                      </Typography>
                    </div>
                  </Paper>
                </Box>
              )}

              {selectedBooking.notes && (
                <Box sx={{ gridColumn: 'span 2' }}>
                  <Typography variant="caption" color="text.secondary">Catatan</Typography>
                  <Paper variant="outlined" sx={{ p: 1.5, bgcolor: '#f9f9f9', mt: 0.5 }}>
                    <Typography variant="body2">{selectedBooking.notes}</Typography>
                  </Paper>
                </Box>
              )}
            </Box>
          </DialogContent>
        )}

        <DialogActions sx={{ px: 3, pb: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Box>
            {selectedBooking?.status === 'Pending' && (
              <FormControlLabel
                control={<Checkbox checked={sendWA} onChange={(e) => setSendWA(e.target.checked)} size="small" color="success" />}
                label={<Typography variant="caption">Kirim Notifikasi WhatsApp</Typography>}
              />
            )}
          </Box>
          <Box>
            <Button onClick={handleCloseDialog} color="inherit" sx={{ mr: 1 }}>Tutup</Button>
            {selectedBooking?.status === 'Pending' && (
              <Button
                onClick={() => handleUpdateStatus(selectedBooking.bookingId, 'Confirmed')}
                variant="contained"
                color="success"
                startIcon={<CheckCircle />}
              >
                Konfirmasi
              </Button>
            )}
          </Box>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default BookingManagement;
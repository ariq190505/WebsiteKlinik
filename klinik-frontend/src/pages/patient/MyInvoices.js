import React, { useState, useEffect } from 'react';
import {
    Typography,
    Paper,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Chip,
    Button,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions
} from '@mui/material';
import {
    Receipt,
    Visibility,
    Print
} from '@mui/icons-material';
import { paymentAPI } from '../../services/api'; // Ensure this is exported in api.js
import { format } from 'date-fns';
import { id } from 'date-fns/locale';

const MyInvoices = () => {
    const [payments, setPayments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedPayment, setSelectedPayment] = useState(null);
    const [openDetail, setOpenDetail] = useState(false);

    useEffect(() => {
        loadMyPayments();
    }, []);

    const loadMyPayments = async () => {
        const user = JSON.parse(localStorage.getItem('user') || '{}');
        try {
            // Priority: UserId, then Phone
            const response = await paymentAPI.getMyPayments(user.userId, user.phone);
            setPayments(response.data);
        } catch (error) {
            console.error('Error loading payments:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleViewDetail = (payment) => {
        setSelectedPayment(payment);
        setOpenDetail(true);
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col gap-1">
                <h2 className="text-3xl font-bold text-[#111318] tracking-tight">Riwayat Pembayaran</h2>
                <p className="text-slate-500">Daftar tagihan dan status pembayaran layanan kesehatan Anda.</p>
            </div>

            <TableContainer component={Paper} elevation={0} className="border border-slate-200 rounded-2xl overflow-hidden">
                <Table>
                    <TableHead>
                        <TableRow className="bg-slate-50">
                            <TableCell className="font-bold text-slate-700">No. Invoice</TableCell>
                            <TableCell className="font-bold text-slate-700">Tanggal</TableCell>
                            <TableCell className="font-bold text-slate-700">Layanan</TableCell>
                            <TableCell className="font-bold text-slate-700">Total</TableCell>
                            <TableCell className="font-bold text-slate-700">Status</TableCell>
                            <TableCell className="font-bold text-slate-700" align="center">Aksi</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {loading ? (
                            <TableRow>
                                <TableCell colSpan={6} align="center" className="py-8 text-slate-500">
                                    Memuat data...
                                </TableCell>
                            </TableRow>
                        ) : payments.length > 0 ? (
                            payments.map((payment) => (
                                <TableRow key={payment.paymentId} hover className="transition-colors">
                                    <TableCell className="font-medium">INV-{payment.paymentId}</TableCell>
                                    <TableCell>{format(new Date(payment.createdAt), 'dd MMM yyyy', { locale: id })}</TableCell>
                                    <TableCell>
                                        <div className="flex flex-col">
                                            <span className="font-medium text-slate-900">{payment.booking?.doctor?.name}</span>
                                            <span className="text-xs text-slate-500">{payment.booking?.bookingType === 'HomeCare' ? 'Home Care' : 'Klinik'}</span>
                                        </div>
                                    </TableCell>
                                    <TableCell className="font-bold text-primary">Rp {payment.totalAmount.toLocaleString('id-ID')}</TableCell>
                                    <TableCell>
                                        <Chip
                                            label={payment.status}
                                            color="success"
                                            size="small"
                                            className="font-bold"
                                        />
                                    </TableCell>
                                    <TableCell align="center">
                                        <Button
                                            startIcon={<Visibility />}
                                            size="small"
                                            onClick={() => handleViewDetail(payment)}
                                            sx={{ textTransform: 'none', borderRadius: 2 }}
                                        >
                                            Detail
                                        </Button>
                                    </TableCell>
                                </TableRow>
                            ))
                        ) : (
                            <TableRow>
                                <TableCell colSpan={6} align="center" className="py-12">
                                    <div className="flex flex-col items-center gap-2 text-slate-400">
                                        <Receipt sx={{ fontSize: 48, opacity: 0.2 }} />
                                        <p>Belum ada riwayat tagihan.</p>
                                    </div>
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </TableContainer>

            {/* Detail Dialog */}
            <Dialog open={openDetail} onClose={() => setOpenDetail(false)} maxWidth="sm" fullWidth PaperProps={{ sx: { borderRadius: 3 } }}>
                <DialogTitle className="border-b border-slate-100 pb-4">
                    <Typography variant="h6" fontWeight="bold">Detail Invoice #INV-{selectedPayment?.paymentId}</Typography>
                </DialogTitle>
                <DialogContent className="pt-6">
                    {selectedPayment && (
                        <div className="space-y-6 pt-4">
                            {/* Header Info */}
                            <div className="bg-slate-50 p-4 rounded-xl flex justify-between items-center">
                                <div>
                                    <p className="text-xs text-slate-500 uppercase font-bold tracking-wider">Tanggal</p>
                                    <p className="font-medium">{format(new Date(selectedPayment.createdAt), 'dd MMMM yyyy HH:mm', { locale: id })}</p>
                                </div>
                                <div className="text-right">
                                    <p className="text-xs text-slate-500 uppercase font-bold tracking-wider">Status</p>
                                    <Chip label="LUNAS" color="success" size="small" className="font-bold" />
                                </div>
                            </div>

                            {/* Doctor Info */}
                            <div>
                                <p className="text-xs text-slate-500 uppercase font-bold tracking-wider mb-2">Layanan Dokter</p>
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                                        <span className="material-symbols-outlined">stethoscope</span>
                                    </div>
                                    <div>
                                        <p className="font-bold text-slate-900">{selectedPayment.booking?.doctor?.name}</p>
                                        <p className="text-sm text-slate-500">{selectedPayment.booking?.doctor?.specialization}</p>
                                    </div>
                                </div>
                            </div>

                            {/* Line Items */}
                            <div>
                                <p className="text-xs text-slate-500 uppercase font-bold tracking-wider mb-2">Rincian Biaya</p>
                                <div className="border border-slate-200 rounded-xl overflow-hidden">
                                    <table className="w-full text-sm">
                                        <thead className="bg-slate-50 text-slate-500">
                                            <tr>
                                                <th className="px-4 py-3 text-left font-medium">Deskripsi</th>
                                                <th className="px-4 py-3 text-right font-medium">Jml</th>
                                                <th className="px-4 py-3 text-right font-medium">Total</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-slate-100">
                                            {selectedPayment.items.map((item, idx) => (
                                                <tr key={idx}>
                                                    <td className="px-4 py-3 text-slate-700">{item.description}</td>
                                                    <td className="px-4 py-3 text-right text-slate-500">{item.quantity}</td>
                                                    <td className="px-4 py-3 text-right font-medium">Rp {item.total.toLocaleString('id-ID')}</td>
                                                </tr>
                                            ))}
                                        </tbody>
                                        <tfoot className="bg-slate-50">
                                            <tr>
                                                <td colSpan={2} className="px-4 py-3 text-right font-bold text-slate-700">TOTAL BAYAR</td>
                                                <td className="px-4 py-3 text-right font-bold text-primary text-lg">
                                                    Rp {selectedPayment.totalAmount.toLocaleString('id-ID')}
                                                </td>
                                            </tr>
                                        </tfoot>
                                    </table>
                                </div>
                            </div>
                        </div>
                    )}
                </DialogContent>
                <DialogActions className="p-4 border-t border-slate-100">
                    <Button onClick={() => setOpenDetail(false)} className="text-slate-500">Tutup</Button>
                    <Button variant="contained" startIcon={<Print />} onClick={() => window.print()} className="bg-primary hover:bg-primary-dark rounded-xl px-6">
                        Cetak Bukti
                    </Button>
                </DialogActions>
            </Dialog>
        </div>
    );
};

export default MyInvoices;

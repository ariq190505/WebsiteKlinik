import React, { useState, useEffect } from 'react';
import {
    Box,
    Typography,
    Paper,
    Grid,
    TextField,
    Button,
    Table,
    TableHead,
    TableRow,
    TableCell,
    TableBody,
    TableContainer,
    Autocomplete,
    IconButton,
    Chip,
    InputAdornment,
    Divider,
    useTheme,
    Card,
    CardContent,
    Tooltip
} from '@mui/material';
import {
    Save,
    PictureAsPdf,
    History,
    Delete,
    Person,
    MedicalServices,
    Subject,
    Assignment,
    Healing,
    Refresh,
    Search
} from '@mui/icons-material';
import { bookingAPI, medicalRecordAPI } from '../../services/api';
import { toast } from 'react-toastify';
import { format } from 'date-fns';
import { id } from 'date-fns/locale';
import jsPDF from 'jspdf';

const MedicalRecords = () => {
    const theme = useTheme();
    const [patients, setPatients] = useState([]);
    const [selectedPatient, setSelectedPatient] = useState(null);
    const [records, setRecords] = useState([]);
    const [formData, setFormData] = useState({
        subjective: '', // Keluhan Pasien
        objective: '',  // Hasil Pemeriksaan Dokter
        assessment: '', // Diagnosa
        plan: ''        // Resep / Tindakan
    });

    useEffect(() => {
        loadPatients();
        loadRecords();
    }, []);

    const loadPatients = async () => {
        try {
            const response = await bookingAPI.getAll();
            // Extract unique patients from bookings
            const uniquePatients = [];
            const map = new Map();

            for (const item of response.data) {
                if (!map.has(item.patientPhone)) {
                    map.set(item.patientPhone, true);
                    uniquePatients.push({
                        name: item.patientName,
                        phone: item.patientPhone,
                        id: item.bookingId, // just for key reference
                        userId: item.userId // Link to User Account
                    });
                }
            }
            setPatients(uniquePatients);
        } catch (error) {
            console.error('Error loading patients:', error);
        }
    };

    const loadRecords = async () => {
        try {
            const response = await medicalRecordAPI.getAll();
            setRecords(response.data);
        } catch (error) {
            console.error('Error loading medical records:', error);
            toast.error('Gagal memuat data rekam medis');
        }
    };

    const handlePatientChange = (event, value) => {
        setSelectedPatient(value);
        setFormData({ subjective: '', objective: '', assessment: '', plan: '' });
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSave = async () => {
        if (!selectedPatient) {
            toast.error('Pilih pasien terlebih dahulu');
            return;
        }
        if (!formData.subjective || !formData.objective || !formData.assessment) {
            toast.error('Mohon lengkapi Subjective, Objective, dan Assessment');
            return;
        }

        const newRecord = {
            patientName: selectedPatient.name,
            patientPhone: selectedPatient.phone,
            bookingId: selectedPatient.id, // Optional linkage
            userId: selectedPatient.userId, // Critical for Patient Dashboard linkage
            ...formData
        };

        try {
            await medicalRecordAPI.create(newRecord);
            toast.success('Rekam medis berhasil disimpan');
            setFormData({ subjective: '', objective: '', assessment: '', plan: '' });
            loadRecords(); // Reload data from API
        } catch (error) {
            console.error('Error saving medical record:', error);
            toast.error('Gagal menyimpan rekam medis');
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Hapus rekam medis ini?')) {
            try {
                await medicalRecordAPI.delete(id);
                toast.success('Data dihapus');
                loadRecords(); // Reload data from API
            } catch (error) {
                console.error('Error deleting medical record:', error);
                toast.error('Gagal menghapus rekam medis');
            }
        }
    };

    const handlePrint = (record) => {
        const doc = new jsPDF();

        // --- 1. HEADER section ---
        // Logo (Simple Medical Cross using geometric shapes)
        doc.setFillColor(46, 125, 50); // Green color
        doc.circle(25, 20, 10, 'F'); // Circle background
        doc.setDrawColor(255, 255, 255);
        doc.setLineWidth(3);
        doc.line(25, 14, 25, 26); // Vertical white line
        doc.line(19, 20, 31, 20); // Horizontal white line

        // Clinic Name & Address
        doc.setFont("helvetica", "bold");
        doc.setFontSize(22);
        doc.setTextColor(46, 125, 50); // Match logo green
        doc.text('KLINIK SEHAT', 45, 18);

        doc.setFont("helvetica", "normal");
        doc.setFontSize(10);
        doc.setTextColor(100, 100, 100); // Grey text
        doc.text('Jl. Kesehatan No. 123, Jakarta Selatan', 45, 24);
        doc.text('Telp: (021) 555-0123 | Email: admin@kliniksehat.com', 45, 29);

        // Line Separator
        doc.setDrawColor(200, 200, 200);
        doc.setLineWidth(0.5);
        doc.line(15, 35, 195, 35);

        // --- 2. TITLE ---
        doc.setFont("helvetica", "bold");
        doc.setFontSize(16);
        doc.setTextColor(0, 0, 0);
        doc.text('REKAM MEDIS PASIEN', 105, 48, null, null, 'center');

        // --- 3. PATIENT INFO (Table format) ---
        const startY = 55;
        doc.setFontSize(11);

        // Left Column (Labels)
        doc.setFont("helvetica", "bold");
        doc.text('No. ID', 20, startY);
        doc.text('Nama Pasien', 20, startY + 7);
        doc.text('No. Telepon', 20, startY + 14);

        // Colons
        doc.text(':', 50, startY);
        doc.text(':', 50, startY + 7);
        doc.text(':', 50, startY + 14);

        // Right Column (Values)
        doc.setFont("helvetica", "normal");
        doc.text(`#${record.id}`, 55, startY);
        doc.text(record.patientName.toUpperCase(), 55, startY + 7);
        doc.text(record.patientPhone, 55, startY + 14);

        // Date on the Right Side
        doc.setFont("helvetica", "bold");
        doc.text('Tanggal Periksa:', 130, startY);
        doc.setFont("helvetica", "normal");
        doc.text(`Tanggal     : ${format(new Date(record.createdAt), 'dd MMMM yyyy HH:mm', { locale: id })}`, 130, startY + 7);

        // --- 4. SOAP CONTENT (Boxed/Featured) ---
        let currentY = 85;

        // Renamed y to sectionY to avoid confusion
        const drawSection = (title, content, sectionY) => {
            doc.setFillColor(240, 248, 255); // Light Blue bg
            doc.setDrawColor(180, 200, 220); // Border color
            doc.rect(20, sectionY, 170, 8, 'FD'); // Title bar

            doc.setFont("helvetica", "bold");
            doc.setFontSize(11);
            doc.setTextColor(0, 51, 102); // Dark blue text
            doc.text(title, 25, sectionY + 5.5);

            // Content
            doc.setFont("helvetica", "normal");
            doc.setTextColor(0, 0, 0);

            // Text wrap handling
            const splitAndDraw = (text, marginTop) => {
                const lines = doc.splitTextToSize(text, 160);
                doc.text(lines, 25, marginTop);
                return lines.length * 5; // Return height used
            };

            // Use sectionY here
            const height = splitAndDraw(content, sectionY + 14);
            return 14 + height + 5; // Total section height + padding
        };

        currentY += drawSection('SUBJECTIVE (Keluhan Utama)', record.subjective, currentY);
        currentY += drawSection('OBJECTIVE (Pemeriksaan Fisik)', record.objective, currentY);
        currentY += drawSection('ASSESSMENT (Diagnosa)', record.assessment, currentY);
        currentY += drawSection('PLAN (Resep & Tindakan)', record.plan, currentY);

        // --- 5. FOOTER & SIGNATURE ---
        // Ensure signature block fits, else add page
        if (currentY > 230) {
            doc.addPage();
            currentY = 40;
        } else {
            currentY = Math.max(currentY + 20, 230); // Push to bottom if space allows
        }

        // Signature Line
        doc.setFont("helvetica", "normal");
        doc.setFontSize(10);
        doc.text('Jakarta, ' + format(new Date(), 'dd MMMM yyyy', { locale: id }), 145, currentY);
        doc.text('Dokter Pemeriksa,', 145, currentY + 5);

        // Placeholder for signature image or space
        // Renamed y to signatureY
        let signatureY = currentY + 25;
        doc.setLineWidth(0.5);
        doc.line(140, signatureY, 190, signatureY); // Line
        doc.text('( ........................... )', 165, signatureY + 5, null, null, 'center');

        // Footer Note
        doc.setFontSize(8);
        doc.setTextColor(150, 150, 150);
        doc.text('Dokumen ini dicetak otomatis oleh Sistem Informasi Klinik Sehat.', 105, 290, null, null, 'center');

        doc.save(`RM_${record.patientName.replace(/\s+/g, '_')}_${format(new Date(), 'yyyyMMdd')}.pdf`);
    };

    // Filter records by selected patient if any, else show all
    const filteredRecords = selectedPatient
        ? records.filter(r => r.patientPhone === selectedPatient.phone)
        : records;

    return (
        <Box sx={{ pb: 5 }}>
            {/* --- PAGE HEADER --- */}
            <Box sx={{ mb: 4, display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, alignItems: 'center', justifyContent: 'space-between', gap: 2 }}>
                <Box>
                    <Typography variant="h4" fontWeight="800" sx={{ color: theme.palette.text.primary, mb: 1, letterSpacing: '-0.5px' }}>
                        Rekam Medis (EMR)
                    </Typography>
                    <Typography variant="body1" color="text.secondary">
                        Manajemen data kesehatan dan riwayat pemeriksaan pasien (SOAP)
                    </Typography>
                </Box>
                <Button
                    variant="outlined"
                    startIcon={<Refresh />}
                    onClick={() => { loadPatients(); loadRecords(); }}
                    sx={{ borderRadius: 2, textTransform: 'none', px: 3 }}
                >
                    Refresh Data
                </Button>
            </Box>

            <Grid container spacing={3}>
                {/* --- INPUT FORM SECTION --- */}
                <Grid item xs={12} lg={4}>
                    <Card elevation={0} sx={{ borderRadius: 3, border: `1px solid ${theme.palette.divider}`, height: '100%' }}>
                        <Box sx={{ p: 2, bgcolor: theme.palette.primary.main, color: '#fff' }}>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                                <MedicalServices fontSize="medium" />
                                <Typography variant="h6" fontWeight="bold">
                                    Pemeriksaan Baru
                                </Typography>
                            </Box>
                        </Box>

                        <CardContent sx={{ p: 3, display: 'flex', flexDirection: 'column', gap: 3 }}>
                            <Autocomplete
                                options={patients}
                                getOptionLabel={(option) => `${option.name} (${option.phone})`}
                                value={selectedPatient}
                                onChange={handlePatientChange}
                                renderInput={(params) => (
                                    <TextField
                                        {...params}
                                        label="Cari Pasien"
                                        placeholder="Ketik nama pasien..."
                                        variant="outlined"
                                        InputProps={{
                                            ...params.InputProps,
                                            startAdornment: (
                                                <>
                                                    <InputAdornment position="start">
                                                        <Search color="action" />
                                                    </InputAdornment>
                                                    {params.InputProps.startAdornment}
                                                </>
                                            )
                                        }}
                                    />
                                )}
                            />

                            <Divider textAlign="left"><Chip label="SOAP Notes" size="small" /></Divider>

                            <TextField
                                label="Subjective (S)"
                                placeholder="Keluhan utama pasien..."
                                name="subjective"
                                multiline
                                rows={3}
                                value={formData.subjective}
                                onChange={handleChange}
                                fullWidth
                                InputProps={{
                                    startAdornment: (
                                        <InputAdornment position="start" sx={{ mt: 1.5, alignSelf: 'flex-start' }}>
                                            <Subject fontSize="small" color="action" />
                                        </InputAdornment>
                                    ),
                                }}
                            />

                            <TextField
                                label="Objective (O)"
                                placeholder="Hasil pemeriksaan fisik, TTV..."
                                name="objective"
                                multiline
                                rows={3}
                                value={formData.objective}
                                onChange={handleChange}
                                fullWidth
                                InputProps={{
                                    startAdornment: (
                                        <InputAdornment position="start" sx={{ mt: 1.5, alignSelf: 'flex-start' }}>
                                            <Assignment fontSize="small" color="action" />
                                        </InputAdornment>
                                    ),
                                }}
                            />

                            <TextField
                                label="Assessment (A)"
                                placeholder="Diagnosa kerja..."
                                name="assessment"
                                value={formData.assessment}
                                onChange={handleChange}
                                fullWidth
                                InputProps={{
                                    startAdornment: (
                                        <InputAdornment position="start">
                                            <Healing fontSize="small" color="action" />
                                        </InputAdornment>
                                    ),
                                }}
                            />

                            <TextField
                                label="Plan (P)"
                                placeholder="Resep obat, tindakan, edukasi..."
                                name="plan"
                                multiline
                                rows={3}
                                value={formData.plan}
                                onChange={handleChange}
                                fullWidth
                                InputProps={{
                                    startAdornment: (
                                        <InputAdornment position="start" sx={{ mt: 1.5, alignSelf: 'flex-start' }}>
                                            <MedicalServices fontSize="small" color="action" />
                                        </InputAdornment>
                                    ),
                                }}
                            />

                            <Button
                                variant="contained"
                                size="large"
                                startIcon={<Save />}
                                onClick={handleSave}
                                fullWidth
                                sx={{ py: 1.5, borderRadius: 2, fontWeight: 'bold', boxShadow: 2, fontSize: '1rem' }}
                            >
                                Simpan Rekam Medis
                            </Button>
                        </CardContent>
                    </Card>
                </Grid>

                {/* --- HISTORY LIST SECTION --- */}
                <Grid item xs={12} lg={8}>
                    <Card elevation={0} sx={{ borderRadius: 3, border: `1px solid ${theme.palette.divider}`, overflow: 'hidden' }}>
                        <Box sx={{ p: 2, bgcolor: '#f8fafc', borderBottom: `1px solid ${theme.palette.divider}`, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                                <History color="primary" />
                                <Typography variant="subtitle1" fontWeight="bold" color="text.primary">
                                    Riwayat Pemeriksaan
                                </Typography>
                            </Box>
                            {selectedPatient && (
                                <Chip
                                    icon={<Person />}
                                    label={selectedPatient.name}
                                    color="primary"
                                    variant="outlined"
                                    onDelete={() => { setSelectedPatient(null); loadRecords(); }}
                                />
                            )}
                        </Box>

                        <TableContainer sx={{ maxHeight: 700 }}>
                            <Table stickyHeader>
                                <TableHead>
                                    <TableRow>
                                        <TableCell sx={{ bgcolor: theme.palette.grey[100], fontWeight: 'bold' }}>Tanggal</TableCell>
                                        {!selectedPatient && <TableCell sx={{ bgcolor: theme.palette.grey[100], fontWeight: 'bold' }}>Pasien</TableCell>}
                                        <TableCell width="25%" sx={{ bgcolor: theme.palette.grey[100], fontWeight: 'bold' }}>Diagnosa (A)</TableCell>
                                        <TableCell width="30%" sx={{ bgcolor: theme.palette.grey[100], fontWeight: 'bold' }}>Tindakan (P)</TableCell>
                                        <TableCell align="center" sx={{ bgcolor: theme.palette.grey[100], fontWeight: 'bold' }}>Aksi</TableCell>
                                    </TableRow>
                                </TableHead>
                                <TableBody>
                                    {filteredRecords.length > 0 ? (
                                        filteredRecords.map((record) => (
                                            <TableRow key={record.id} hover sx={{ '&:hover': { bgcolor: '#f8fafc' } }}>
                                                <TableCell>
                                                    <Typography variant="body2" fontWeight="500">
                                                        {format(new Date(record.createdAt), 'dd/MM/yyyy', { locale: id })}
                                                    </Typography>
                                                    <Typography variant="caption" color="text.secondary">
                                                        {format(new Date(record.createdAt), 'HH:mm')} WIB
                                                    </Typography>
                                                </TableCell>
                                                {!selectedPatient && (
                                                    <TableCell>
                                                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                                            {/* Avatar or Icon could go here */}
                                                            <Box>
                                                                <Typography variant="subtitle2" fontWeight="600" color="primary.main">
                                                                    {record.patientName}
                                                                </Typography>
                                                                <Typography variant="caption" color="text.secondary">
                                                                    {record.patientPhone}
                                                                </Typography>
                                                            </Box>
                                                        </Box>
                                                    </TableCell>
                                                )}
                                                <TableCell>
                                                    <Chip label={record.assessment} size="small" color="default" sx={{ bgcolor: '#e2e8f0', fontWeight: 500 }} />
                                                </TableCell>
                                                <TableCell>
                                                    <Typography variant="body2" sx={{ whiteSpace: 'pre-line', fontSize: '0.875rem' }}>
                                                        {record.plan}
                                                    </Typography>
                                                </TableCell>
                                                <TableCell align="center">
                                                    <Box sx={{ display: 'flex', justifyContent: 'center', gap: 1 }}>
                                                        <Tooltip title="Cetak PDF">
                                                            <IconButton color="primary" onClick={() => handlePrint(record)} size="small" sx={{ bgcolor: theme.palette.primary.light + '20' }}>
                                                                <PictureAsPdf fontSize="small" />
                                                            </IconButton>
                                                        </Tooltip>
                                                        <Tooltip title="Hapus Data">
                                                            <IconButton color="error" onClick={() => handleDelete(record.id)} size="small" sx={{ bgcolor: theme.palette.error.light + '20' }}>
                                                                <Delete fontSize="small" />
                                                            </IconButton>
                                                        </Tooltip>
                                                    </Box>
                                                </TableCell>
                                            </TableRow>
                                        ))
                                    ) : (
                                        <TableRow>
                                            <TableCell colSpan={5} align="center" sx={{ py: 8 }}>
                                                <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2, opacity: 0.6 }}>
                                                    <History sx={{ fontSize: 60, color: 'text.secondary' }} />
                                                    <Typography color="text.secondary" variant="h6">
                                                        Belum ada data rekam medis
                                                    </Typography>
                                                    <Button variant="text" onClick={() => { setSelectedPatient(null); }}>
                                                        Tampilkan Semua Data
                                                    </Button>
                                                </Box>
                                            </TableCell>
                                        </TableRow>
                                    )}
                                </TableBody>
                            </Table>
                        </TableContainer>
                    </Card>
                </Grid>
            </Grid>
        </Box>
    );
};

export default MedicalRecords;

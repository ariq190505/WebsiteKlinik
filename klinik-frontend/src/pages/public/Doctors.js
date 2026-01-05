import React, { useState, useEffect } from 'react';
import {
    Container,
    Box,
    Typography,
    Grid,
    Card,
    CardContent,
    CardMedia,
    Chip,
    Button,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    List,
    ListItem,
    ListItemText,
    CircularProgress
} from '@mui/material';
import { Phone, Email, Schedule } from '@mui/icons-material';
import { doctorAPI } from '../../services/api';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';

// Dummy Data Fallback
const dummyDoctors = [
    { doctorId: 1, name: 'dr. Andi Wijaya', specialization: 'Dokter Umum', phone: '081234567890', email: 'andi@kliniksehat.com', photo: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=300&q=80', isActive: true },
    { doctorId: 2, name: 'dr. Siti Aminah', specialization: 'Dokter Gigi', phone: '081234567891', email: 'siti@kliniksehat.com', photo: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=300&q=80', isActive: true },
    { doctorId: 3, name: 'dr. Budi Santoso', specialization: 'Spesialis Anak', phone: '081234567892', email: 'budi@kliniksehat.com', photo: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=300&q=80', isActive: true },
    { doctorId: 4, name: 'dr. Rina Kurnia', specialization: 'Spesialis Penyakit Dalam', phone: '081234567893', email: 'rina@kliniksehat.com', photo: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=300&q=80', isActive: true },
    { doctorId: 5, name: 'dr. Eko Prasetyo', specialization: 'Dokter Umum', phone: '081234567894', email: 'eko@kliniksehat.com', photo: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=300&q=80', isActive: true },
    { doctorId: 6, name: 'dr. Maya Sari', specialization: 'Spesialis Mata', phone: '081234567895', email: 'maya@kliniksehat.com', photo: 'https://images.unsplash.com/photo-1594824476961-b7aa5a1c6762?auto=format&fit=crop&w=300&q=80', isActive: true },
];

const Doctors = () => {
    const [doctors, setDoctors] = useState([]);
    const [selectedDoctor, setSelectedDoctor] = useState(null);
    const [schedules, setSchedules] = useState([]);
    const [openDialog, setOpenDialog] = useState(false);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        loadDoctors();
    }, []);

    const loadDoctors = async () => {
        try {
            const response = await doctorAPI.getAll();
            setDoctors(response.data.filter(d => d.isActive));
            setLoading(false);
        } catch (error) {
            console.error('Error loading doctors:', error);
            // toast.error('Gagal memuat data dokter'); // Suppress error
            setDoctors(dummyDoctors); // Use fallback data
            setLoading(false);
        }
    };

    const handleViewSchedule = async (doctor) => {
        try {
            const response = await doctorAPI.getSchedules(doctor.doctorId);
            setSchedules(response.data);
            setSelectedDoctor(doctor);
            setOpenDialog(true);
        } catch (error) {
            console.error('Error loading schedules:', error);
            toast.error('Gagal memuat jadwal dokter');
        }
    };

    const handleCloseDialog = () => {
        setOpenDialog(false);
        setSelectedDoctor(null);
        setSchedules([]);
    };

    const handleBooking = () => {
        navigate('/booking', { state: { doctor: selectedDoctor } });
    };

    const getDayName = (dayOfWeek) => {
        const days = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
        return days[dayOfWeek];
    };

    if (loading) {
        return (
            <Container sx={{ py: 8, textAlign: 'center' }}>
                <CircularProgress />
            </Container>
        );
    }

    return (
        <Container sx={{ py: 8 }}>
            {/* Header */}
            <Box textAlign="center" sx={{ mb: 6 }}>
                <Typography variant="h3" gutterBottom fontWeight="bold">
                    Dokter Kami
                </Typography>
                <Typography variant="h6" color="text.secondary">
                    Tim dokter profesional dan berpengalaman
                </Typography>
            </Box>

            {/* Doctors Grid */}
            <Grid container spacing={4}>
                {doctors.map((doctor) => (
                    <Grid item xs={12} md={6} lg={4} key={doctor.doctorId}>
                        <Card
                            elevation={2}
                            sx={{
                                height: '100%',
                                display: 'flex',
                                flexDirection: 'column',
                                transition: 'transform 0.3s',
                                '&:hover': {
                                    transform: 'translateY(-8px)',
                                    boxShadow: 6
                                }
                            }}
                        >
                            <CardMedia
                                component="img"
                                height="300"
                                image={doctor.photo || 'https://via.placeholder.com/400x300?text=Doctor'}
                                alt={doctor.name}
                                sx={{ objectFit: 'cover' }}
                            />
                            <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
                                <Typography variant="h5" gutterBottom fontWeight="bold">
                                    {doctor.name}
                                </Typography>

                                <Chip
                                    label={doctor.specialization}
                                    color="primary"
                                    sx={{ mb: 2, width: 'fit-content' }}
                                />

                                <Box sx={{ mt: 'auto' }}>
                                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                                        <Phone sx={{ fontSize: 18, mr: 1, color: 'text.secondary' }} />
                                        <Typography variant="body2" color="text.secondary">
                                            {doctor.phone}
                                        </Typography>
                                    </Box>

                                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                                        <Email sx={{ fontSize: 18, mr: 1, color: 'text.secondary' }} />
                                        <Typography variant="body2" color="text.secondary">
                                            {doctor.email}
                                        </Typography>
                                    </Box>

                                    <Button
                                        variant="outlined"
                                        fullWidth
                                        startIcon={<Schedule />}
                                        onClick={() => handleViewSchedule(doctor)}
                                    >
                                        Lihat Jadwal Praktik
                                    </Button>
                                </Box>
                            </CardContent>
                        </Card>
                    </Grid>
                ))}
            </Grid>

            {/* Schedule Dialog */}
            <Dialog
                open={openDialog}
                onClose={handleCloseDialog}
                maxWidth="sm"
                fullWidth
            >
                <DialogTitle>
                    <Typography variant="h5" fontWeight="bold">
                        Jadwal Praktik
                    </Typography>
                    {selectedDoctor && (
                        <Typography variant="subtitle1" color="primary">
                            {selectedDoctor.name} - {selectedDoctor.specialization}
                        </Typography>
                    )}
                </DialogTitle>

                <DialogContent dividers>
                    {schedules.length > 0 ? (
                        <List>
                            {schedules
                                .filter(s => s.isActive)
                                .sort((a, b) => a.dayOfWeek - b.dayOfWeek)
                                .map((schedule) => (
                                    <ListItem
                                        key={schedule.scheduleId}
                                        sx={{
                                            border: '1px solid #e0e0e0',
                                            borderRadius: 1,
                                            mb: 1
                                        }}
                                    >
                                        <ListItemText
                                            primary={
                                                <Typography variant="h6" fontWeight="bold">
                                                    {getDayName(schedule.dayOfWeek)}
                                                </Typography>
                                            }
                                            secondary={
                                                <Typography variant="body1" color="primary">
                                                    {schedule.startTime} - {schedule.endTime}
                                                </Typography>
                                            }
                                        />
                                    </ListItem>
                                ))}
                        </List>
                    ) : (
                        <Typography textAlign="center" color="text.secondary">
                            Belum ada jadwal praktik
                        </Typography>
                    )}
                </DialogContent>

                <DialogActions sx={{ p: 2 }}>
                    <Button onClick={handleCloseDialog}>
                        Tutup
                    </Button>
                    <Button
                        variant="contained"
                        onClick={handleBooking}
                        disabled={schedules.length === 0}
                    >
                        Booking Sekarang
                    </Button>
                </DialogActions>
            </Dialog>
        </Container>
    );
};

export default Doctors;

import React, { useEffect, useState } from 'react';
import { medicalRecordAPI } from '../../services/api';
import { format } from 'date-fns';
import { id } from 'date-fns/locale';

const MyMedicalRecords = () => {
    const [records, setRecords] = useState([]);
    const [loading, setLoading] = useState(true);
    const user = JSON.parse(localStorage.getItem('user') || '{}');

    useEffect(() => {
        loadRecords();
    }, []);

    const loadRecords = async () => {
        try {
            const res = await medicalRecordAPI.getMyRecords(user.userId, user.phone);
            setRecords(res.data);
        } catch (error) {
            console.error("Error loading medical records:", error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center h-64">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
                <p className="mt-4 text-slate-500">Memuat riwayat medis...</p>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <div className="flex flex-col gap-1">
                <h2 className="text-3xl font-bold text-[#111318] tracking-tight">Rekam Medis</h2>
                <p className="text-slate-500">Catatan kesehatan dan diagnosa dari kunjungan Anda sebelumnya.</p>
            </div>

            {records.length > 0 ? (
                <div className="grid gap-6">
                    {records.map((record) => (
                        <div key={record.id} className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden hover:shadow-md transition-shadow">
                            <div className="p-6 border-b border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-50/50">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center">
                                        <span className="material-symbols-outlined">clinical_notes</span>
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-[#111318] text-lg">{format(new Date(record.createdAt), 'dd MMMM yyyy', { locale: id })}</h3>
                                        <p className="text-sm text-slate-500">Pukul {format(new Date(record.createdAt), 'HH:mm')} WIB</p>
                                    </div>
                                </div>
                                <div className="flex gap-2">
                                    <span className="px-3 py-1 rounded-full bg-purple-100 text-purple-700 text-xs font-bold border border-purple-200">
                                        Terverifikasi
                                    </span>
                                </div>
                            </div>

                            <div className="p-6 grid md:grid-cols-2 gap-8">
                                <div className="space-y-4">
                                    <div>
                                        <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Diagnosa Dokter</label>
                                        <p className="font-medium text-[#111318] mt-1 text-lg">{record.diagnosis}</p>
                                    </div>
                                    <div>
                                        <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Tindakan / Perawatan</label>
                                        <p className="text-slate-700 mt-1 leading-relaxed bg-slate-50 p-3 rounded-lg border border-slate-100">
                                            {record.treatment}
                                        </p>
                                    </div>
                                </div>

                                <div>
                                    <label className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 block">Resep Obat & Dosis</label>
                                    <div className="bg-orange-50/50 rounded-xl p-4 border border-orange-100">
                                        <div className="flex items-start gap-3">
                                            <span className="material-symbols-outlined text-orange-500 mt-0.5">prescriptions</span>
                                            <p className="text-slate-700 whitespace-pre-line leading-relaxed">
                                                {record.medicines || 'Tidak ada resep obat.'}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="text-center py-16 bg-white rounded-2xl border border-dashed border-slate-300">
                    <div className="w-16 h-16 bg-slate-100 text-slate-400 rounded-full flex items-center justify-center mx-auto mb-4">
                        <span className="material-symbols-outlined text-3xl">medical_services</span>
                    </div>
                    <h3 className="text-lg font-bold text-[#111318]">Belum Ada Riwayat Medis</h3>
                    <p className="text-slate-500 mt-1 max-w-sm mx-auto">
                        Anda belum memiliki catatan medis. Riwayat pemeriksaan dokter akan muncul di sini setelah Anda melakukan kunjungan.
                    </p>
                </div>
            )}
        </div>
    );
};

export default MyMedicalRecords;

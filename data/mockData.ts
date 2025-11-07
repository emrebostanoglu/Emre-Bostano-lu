
import { HospitalPerformanceData, EmergencyServiceData } from '../types';

const generateMonthlyTrend = (baseValue: number) => {
  const months = ['Oca', 'Şub', 'Mar', 'Nis', 'May', 'Haz', 'Tem', 'Ağu', 'Eyl', 'Eki', 'Kas', 'Ara'];
  return months.map(month => ({
    name: month,
    value: Math.floor(baseValue + (Math.random() - 0.5) * (baseValue * 0.2)),
  }));
};

export const publicHospitalsData: HospitalPerformanceData[] = [
  {
    id: 'kh_1',
    name: 'Kocaeli Devlet Hastanesi',
    patientCount: 15230,
    bedOccupancyRate: 85,
    avgStayDuration: 5.2,
    polyclinicCount: 120,
    monthlyPatientTrend: generateMonthlyTrend(15000),
  },
  {
    id: 'kh_2',
    name: 'Derince Eğitim ve Araştırma Hastanesi',
    patientCount: 12540,
    bedOccupancyRate: 92,
    avgStayDuration: 6.1,
    polyclinicCount: 95,
    monthlyPatientTrend: generateMonthlyTrend(12500),
  },
  {
    id: 'kh_3',
    name: 'Gebze Fatih Devlet Hastanesi',
    patientCount: 18900,
    bedOccupancyRate: 88,
    avgStayDuration: 4.8,
    polyclinicCount: 150,
    monthlyPatientTrend: generateMonthlyTrend(19000),
  },
    {
    id: 'kh_4',
    name: 'Gölcük Necati Çelik Devlet Hastanesi',
    patientCount: 8750,
    bedOccupancyRate: 78,
    avgStayDuration: 4.5,
    polyclinicCount: 65,
    monthlyPatientTrend: generateMonthlyTrend(8700),
  },
];

export const privateHospitalsData: HospitalPerformanceData[] = [
  {
    id: 'oh_1',
    name: 'Özel Akademi Hastanesi',
    patientCount: 7800,
    bedOccupancyRate
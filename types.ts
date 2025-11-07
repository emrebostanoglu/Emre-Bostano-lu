
export interface MonthlyData {
  name: string;
  value: number;
}

export interface HospitalPerformanceData {
  id: string;
  name: string;
  patientCount: number;
  bedOccupancyRate: number;
  avgStayDuration: number; // in days
  polyclinicCount: number;
  monthlyPatientTrend: MonthlyData[];
}

export interface EmergencyServiceData {
  id: string;
  stationName: string;
  callCount: number;
  avgResponseTime: number; // in minutes
  interventionCount: number;
  monthlyCallTrend: MonthlyData[];
}

export type ViewType = 'public' | 'private' | 'emergency' | 'integrated';

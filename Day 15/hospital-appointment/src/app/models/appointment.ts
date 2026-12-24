export interface Appointment {
  id: number;
  patientName: string;
  email: string;
  phone: string;
  age: number | null;
  gender: string;
  department: string;
  doctorName: string;
  date: string;
  time: string;
  reason: string;
  terms: boolean;
  status: 'Confirmed' | 'Cancelled';
}

export const DOCTORS: Record<string, string[]> = {
  'General Medicine': [
    'Dr. Anil Kumar',
    'Dr. Priya Sharma'
  ],
  'Cardiology': [
    'Dr. Ravi Teja',
    'Dr. Meera Reddy'
  ],
  'Dermatology': [
    'Dr. Sneha Rao',
    'Dr. Kiran Patel'
  ],
  'Orthopedics': [
    'Dr. Arjun Singh',
    'Dr. Divya Rani'
  ],
  'Neurology': [
    'Dr. Vikram Rao',
    'Dr. Anusha Reddy'
  ]
};

export const DEPARTMENTS = Object.keys(DOCTORS);

export function createEmptyAppointment(): Appointment {
  return {
    id: 0,
    patientName: '',
    email: '',
    phone: '',
    age: null,
    gender: '',
    department: '',
    doctorName: '',
    date: '',
    time: '',
    reason: '',
    terms: false,
    status: 'Confirmed'
  };
}

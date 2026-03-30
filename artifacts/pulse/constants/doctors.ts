export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  specialtyKey: string;
  experience: number;
  rating: number;
  reviews: number;
  hospital: string;
  location: string;
  available: boolean;
  fee: number;
  bio: string;
  certifications: string[];
  avatar?: string;
}

export const SPECIALTIES = [
  { key: "allSpecialists", icon: "grid", color: "#3765AF" },
  { key: "generalPhysician", icon: "user", color: "#10B981" },
  { key: "dentist", icon: "smile", color: "#F59E0B" },
  { key: "gynecologist", icon: "heart", color: "#EC4899" },
  { key: "pediatrician", icon: "baby", color: "#8B5CF6" },
  { key: "surgeon", icon: "scissors", color: "#EF4444" },
  { key: "mentalHealth", icon: "brain", color: "#06B6D4" },
  { key: "pharmacist", icon: "pill", color: "#84CC16" },
  { key: "nursesHomecare", icon: "home", color: "#F97316" },
];

export const DOCTORS: Doctor[] = [
  {
    id: "1",
    name: "Dr. Tigist Haile",
    specialty: "Cardiologist",
    specialtyKey: "allSpecialists",
    experience: 12,
    rating: 4.9,
    reviews: 243,
    hospital: "Black Lion Hospital",
    location: "Addis Ababa",
    available: true,
    fee: 800,
    bio: "Dr. Tigist Haile is a leading cardiologist with over 12 years of experience treating heart conditions across Ethiopia. She trained at Addis Ababa University and completed her fellowship in Cairo.",
    certifications: ["MD - Cardiology", "FACC", "Ethiopian Medical Board"],
  },
  {
    id: "2",
    name: "Dr. Solomon Bekele",
    specialty: "General Physician",
    specialtyKey: "generalPhysician",
    experience: 8,
    rating: 4.7,
    reviews: 178,
    hospital: "St. Paul's Hospital",
    location: "Addis Ababa",
    available: true,
    fee: 500,
    bio: "Dr. Solomon is a trusted general physician with extensive experience in primary care, diabetes management, and preventive medicine.",
    certifications: ["MD - Internal Medicine", "Ethiopian Medical Board"],
  },
  {
    id: "3",
    name: "Dr. Mekdes Worku",
    specialty: "Gynecologist",
    specialtyKey: "gynecologist",
    experience: 15,
    rating: 4.8,
    reviews: 312,
    hospital: "Gandhi Memorial Hospital",
    location: "Addis Ababa",
    available: true,
    fee: 1000,
    bio: "Dr. Mekdes is a highly experienced OB-GYN specialist with particular expertise in high-risk pregnancies and maternal health.",
    certifications: ["MD - Obstetrics & Gynecology", "FRCOG", "Ethiopian Medical Board"],
  },
  {
    id: "4",
    name: "Dr. Abel Tesfaye",
    specialty: "Dentist",
    specialtyKey: "dentist",
    experience: 6,
    rating: 4.6,
    reviews: 89,
    hospital: "Ras Desta Damtew Hospital",
    location: "Addis Ababa",
    available: false,
    fee: 400,
    bio: "Dr. Abel specializes in cosmetic and restorative dentistry, providing comprehensive oral healthcare with the latest techniques.",
    certifications: ["BDS", "Diploma in Orthodontics", "Ethiopian Dental Association"],
  },
  {
    id: "5",
    name: "Dr. Yonas Girma",
    specialty: "Pediatrician",
    specialtyKey: "pediatrician",
    experience: 10,
    rating: 4.9,
    reviews: 201,
    hospital: "Yekatit 12 Hospital",
    location: "Addis Ababa",
    available: true,
    fee: 600,
    bio: "Dr. Yonas is a dedicated pediatrician with a passion for child health, nutrition, and development. He's known for his gentle approach with young patients.",
    certifications: ["MD - Pediatrics", "Diploma in Child Nutrition", "Ethiopian Medical Board"],
  },
  {
    id: "6",
    name: "Dr. Hana Alemu",
    specialty: "Mental Health",
    specialtyKey: "mentalHealth",
    experience: 9,
    rating: 4.8,
    reviews: 156,
    hospital: "Amanuel Mental Health Hospital",
    location: "Addis Ababa",
    available: true,
    fee: 700,
    bio: "Dr. Hana is a compassionate psychiatrist specializing in anxiety, depression, and trauma-informed care. She offers both in-person and teleconsultation.",
    certifications: ["MD - Psychiatry", "CBT Certified", "Ethiopian Psychiatric Association"],
  },
  {
    id: "7",
    name: "Dr. Dawit Mekonnen",
    specialty: "Surgeon",
    specialtyKey: "surgeon",
    experience: 18,
    rating: 4.7,
    reviews: 89,
    hospital: "Menelik II Hospital",
    location: "Addis Ababa",
    available: true,
    fee: 1500,
    bio: "Dr. Dawit is a senior general and laparoscopic surgeon with nearly two decades of surgical experience in Ethiopia's top hospitals.",
    certifications: ["MD - General Surgery", "FACS", "Ethiopian Surgical Society"],
  },
  {
    id: "8",
    name: "Pharm. Selamawit Tadesse",
    specialty: "Pharmacist",
    specialtyKey: "pharmacist",
    experience: 7,
    rating: 4.5,
    reviews: 64,
    hospital: "Ethiopian Pharmacists Association",
    location: "Addis Ababa",
    available: true,
    fee: 300,
    bio: "Pharmacist Selamawit provides expert medication counseling, drug interaction checks, and clinical pharmacy services.",
    certifications: ["B.Pharm", "Diploma in Clinical Pharmacy", "Ethiopian Pharmacists Association"],
  },
];

export const HOSPITALS = [
  { id: "h1", name: "Black Lion Hospital", beds: 800, location: "Tikur Anbessa Area, Addis Ababa" },
  { id: "h2", name: "St. Paul's Hospital", beds: 600, location: "Gulele, Addis Ababa" },
  { id: "h3", name: "Gandhi Memorial Hospital", beds: 400, location: "Lideta, Addis Ababa" },
  { id: "h4", name: "Menelik II Hospital", beds: 300, location: "Entoto, Addis Ababa" },
  { id: "h5", name: "Yekatit 12 Hospital", beds: 450, location: "Arada, Addis Ababa" },
];

export const CLINICS = [
  { id: "c1", name: "Bole Medical Center", specialties: ["General", "Dental", "Pediatrics"], location: "Bole, Addis Ababa" },
  { id: "c2", name: "Kazanchis Health Clinic", specialties: ["General", "OB-GYN"], location: "Kazanchis, Addis Ababa" },
  { id: "c3", name: "CMC Diagnostic & Medical Center", specialties: ["Diagnostics", "Cardiology", "Internal Medicine"], location: "CMC, Addis Ababa" },
  { id: "c4", name: "Summit Specialty Clinic", specialties: ["Orthopedics", "Surgery"], location: "Summit, Addis Ababa" },
];

export const PHARMACIES = [
  { id: "p1", name: "Kenema Pharmacy", open24h: true, location: "Bole, Addis Ababa" },
  { id: "p2", name: "Genet Pharmacy", open24h: false, location: "Piazza, Addis Ababa" },
  { id: "p3", name: "Betezatha Pharmacy", open24h: true, location: "Kirkos, Addis Ababa" },
  { id: "p4", name: "Hub Pharmacy", open24h: false, location: "Sarbet, Addis Ababa" },
];

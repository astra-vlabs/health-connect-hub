export type Category = {
  id: string;
  label: string;
  icon: string; // lucide name
  color: string; // tailwind class hint via bg-<>/10
};

export const categories: Category[] = [
  { id: "doctor", label: "Doctor", icon: "Stethoscope", color: "primary" },
  { id: "nurse", label: "Nurse", icon: "Syringe", color: "accent" },
  { id: "caregiver", label: "Caregiver", icon: "HeartHandshake", color: "secondary" },
  { id: "pharmacy", label: "Pharmacy", icon: "Pill", color: "primary" },
  { id: "clinic", label: "Clinic", icon: "Building2", color: "accent" },
  { id: "dentist", label: "Dentist", icon: "Smile", color: "secondary" },
  { id: "physio", label: "Physio", icon: "Activity", color: "primary" },
  { id: "lab", label: "Laboratory", icon: "FlaskConical", color: "accent" },
  { id: "nutritionist", label: "Nutrition", icon: "Apple", color: "secondary" },
  { id: "psychologist", label: "Psychology", icon: "Brain", color: "primary" },
  { id: "ambulance", label: "Ambulance", icon: "Ambulance", color: "destructive" },
  { id: "homecare", label: "Home Care", icon: "Home", color: "accent" },
];

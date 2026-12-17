import { providers } from "./providers";

export type Booking = {
  id: string;
  providerId: string;
  service: string;
  date: string; // ISO
  timeLabel: string;
  mode: "physical" | "home" | "online";
  status: "upcoming" | "past" | "cancelled";
  price: number;
};

export const bookings: Booking[] = [
  { id: "b1", providerId: providers[0].id, service: "General Consultation", date: "2026-07-22", timeLabel: "10:30", mode: "physical", status: "upcoming", price: 35 },
  { id: "b2", providerId: providers[1].id, service: "Home Visit — Wound Care", date: "2026-07-19", timeLabel: "14:00", mode: "home", status: "upcoming", price: 25 },
  { id: "b3", providerId: providers[4].id, service: "Rehab Session", date: "2026-06-30", timeLabel: "09:00", mode: "physical", status: "past", price: 30 },
  { id: "b4", providerId: providers[2].id, service: "Cleaning & Polish", date: "2026-06-14", timeLabel: "11:00", mode: "physical", status: "past", price: 45 },
];

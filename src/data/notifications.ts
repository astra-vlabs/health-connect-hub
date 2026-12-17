export type Notification = {
  id: string;
  title: string;
  body: string;
  time: string;
  kind: "appointment" | "message" | "order" | "promo" | "system";
  read: boolean;
};

export const notifications: Notification[] = [
  { id: "n1", title: "Appointment reminder", body: "Dr. Tendai Moyo — tomorrow at 10:30.", time: "2h", kind: "appointment", read: false },
  { id: "n2", title: "New message", body: "Sr. Chipo: I'll bring the dressings.", time: "5h", kind: "message", read: false },
  { id: "n3", title: "Order shipped", body: "Your order #4821 is out for delivery.", time: "1d", kind: "order", read: true },
  { id: "n4", title: "20% off supplements", body: "Harmony Pharmacy weekend promo.", time: "2d", kind: "promo", read: true },
  { id: "n5", title: "Verification approved", body: "Your patient profile is verified.", time: "1w", kind: "system", read: true },
];

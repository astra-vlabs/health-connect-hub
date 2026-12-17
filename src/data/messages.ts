import { providers } from "./providers";

export type Message = {
  id: string;
  fromMe: boolean;
  text?: string;
  kind?: "text" | "image" | "voice";
  time: string;
};

export type Conversation = {
  id: string;
  providerId: string;
  lastMessage: string;
  time: string;
  unread: number;
  online: boolean;
  messages: Message[];
};

export const conversations: Conversation[] = [
  {
    id: "c1",
    providerId: providers[0].id,
    lastMessage: "Great, see you at 10:30 tomorrow.",
    time: "2m",
    unread: 2,
    online: true,
    messages: [
      { id: "m1", fromMe: true, text: "Hi doctor, I'd like to confirm my appointment.", time: "10:20" },
      { id: "m2", fromMe: false, text: "Confirmed. Please arrive 10 min early.", time: "10:22" },
      { id: "m3", fromMe: true, text: "Perfect, thank you.", time: "10:23" },
      { id: "m4", fromMe: false, text: "Great, see you at 10:30 tomorrow.", time: "10:24" },
    ],
  },
  {
    id: "c2",
    providerId: providers[1].id,
    lastMessage: "I'll bring the dressings.",
    time: "1h",
    unread: 0,
    online: false,
    messages: [
      { id: "m1", fromMe: true, text: "Do I need to buy anything before the visit?", time: "09:00" },
      { id: "m2", fromMe: false, text: "I'll bring the dressings.", time: "09:12" },
    ],
  },
  {
    id: "c3",
    providerId: providers[3].id,
    lastMessage: "Your order is out for delivery.",
    time: "3h",
    unread: 1,
    online: true,
    messages: [
      { id: "m1", fromMe: false, text: "Your order is out for delivery.", time: "08:40" },
    ],
  },
];

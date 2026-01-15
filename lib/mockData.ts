export interface User {
  id: string;
  name: string;
  email: string;
  role: "user" | "admin";
  membership?: Membership;
}

export interface Membership {
  id: string;
  plan: "basic" | "premium" | "vip";
  status: "active" | "inactive" | "expired";
  startDate: string;
  endDate: string;
  hoursUsed: number;
  hoursLimit: number;
}

export interface Court {
  id: string;
  name: string;
  type: "fútbol" | "tenis" | "básquet" | "vóley";
  status: "available" | "occupied" | "maintenance";
  image?: string;
}

export interface Reservation {
  id: string;
  userId: string;
  courtId: string;
  courtName: string;
  date: string;
  time: string;
  duration: number;
  status: "confirmed" | "cancelled" | "completed";
  createdAt: string;
}

export const mockUsers: User[] = [
  {
    id: "1",
    name: "Juan Pérez",
    email: "juan@example.com",
    role: "user",
    membership: {
      id: "m1",
      plan: "premium",
      status: "active",
      startDate: "2024-01-01",
      endDate: "2024-12-31",
      hoursUsed: 45,
      hoursLimit: 100,
    },
  },
  {
    id: "2",
    name: "María García",
    email: "maria@example.com",
    role: "user",
    membership: {
      id: "m2",
      plan: "basic",
      status: "active",
      startDate: "2024-02-01",
      endDate: "2024-11-30",
      hoursUsed: 20,
      hoursLimit: 50,
    },
  },
];

export const mockCourts: Court[] = [
  {
    id: "c1",
    name: "Cancha Fútbol 1",
    type: "fútbol",
    status: "available",
  },
  {
    id: "c2",
    name: "Cancha Fútbol 2",
    type: "fútbol",
    status: "available",
  },
  {
    id: "c3",
    name: "Cancha Tenis 1",
    type: "tenis",
    status: "occupied",
  },
  {
    id: "c4",
    name: "Cancha Básquet 1",
    type: "básquet",
    status: "available",
  },
  {
    id: "c5",
    name: "Cancha Vóley 1",
    type: "vóley",
    status: "available",
  },
];

export const mockReservations: Reservation[] = [
  {
    id: "r1",
    userId: "1",
    courtId: "c1",
    courtName: "Cancha Fútbol 1",
    date: "2024-03-15",
    time: "18:00",
    duration: 2,
    status: "confirmed",
    createdAt: "2024-03-10T10:00:00Z",
  },
  {
    id: "r2",
    userId: "1",
    courtId: "c2",
    courtName: "Cancha Fútbol 2",
    date: "2024-03-20",
    time: "19:00",
    duration: 1,
    status: "confirmed",
    createdAt: "2024-03-12T14:00:00Z",
  },
];

export const membershipPlans = {
  basic: {
    name: "Básico",
    price: 29,
    hoursLimit: 50,
    features: ["50 horas/mes", "Reserva hasta 7 días antes", "Soporte básico"],
  },
  premium: {
    name: "Premium",
    price: 59,
    hoursLimit: 100,
    features: [
      "100 horas/mes",
      "Reserva hasta 14 días antes",
      "Soporte prioritario",
      "Descuentos en eventos",
    ],
  },
  vip: {
    name: "VIP",
    price: 99,
    hoursLimit: 200,
    features: [
      "200 horas/mes",
      "Reserva hasta 30 días antes",
      "Soporte 24/7",
      "Acceso exclusivo",
      "Entrenador personal",
    ],
  },
};

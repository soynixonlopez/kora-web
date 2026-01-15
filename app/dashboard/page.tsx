"use client";

import { useAuth } from "@/hooks/useAuth";
import { Card } from "@/components/ui/Card";
import {
  CreditCard,
  Calendar,
  Clock,
  CheckCircle,
  XCircle,
} from "lucide-react";
import { format } from "date-fns";
import { es } from "date-fns/locale";
import { mockReservations } from "@/lib/mockData";

export default function DashboardPage() {
  const { user } = useAuth();

  const nextReservation = mockReservations
    .filter((r) => r.userId === user?.id && r.status === "confirmed")
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())[0];

  const stats = [
    {
      title: "Membresía",
      value: user?.membership?.plan.toUpperCase() || "Sin membresía",
      subtitle: user?.membership?.status === "active" ? "Activa" : "Inactiva",
      icon: CreditCard,
      color: user?.membership?.status === "active" ? "text-green-600" : "text-gray-600",
    },
    {
      title: "Próxima Reserva",
      value: nextReservation
        ? format(new Date(nextReservation.date), "dd MMM", { locale: es })
        : "Sin reservas",
      subtitle: nextReservation
        ? `${nextReservation.time} - ${nextReservation.courtName}`
        : "No hay reservas programadas",
      icon: Calendar,
      color: nextReservation ? "text-primary-600" : "text-gray-400",
    },
    {
      title: "Horas Usadas",
      value: `${user?.membership?.hoursUsed || 0} / ${user?.membership?.hoursLimit || 0}`,
      subtitle: "Este mes",
      icon: Clock,
      color: "text-blue-600",
    },
    {
      title: "Estado Cuenta",
      value: user?.membership?.status === "active" ? "Activa" : "Inactiva",
      subtitle: user?.membership?.endDate
        ? `Vence: ${format(new Date(user.membership.endDate), "dd MMM yyyy", { locale: es })}`
        : "Sin membresía",
      icon: user?.membership?.status === "active" ? CheckCircle : XCircle,
      color: user?.membership?.status === "active" ? "text-green-600" : "text-red-600",
    },
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Bienvenido, {user?.name}
        </h1>
        <p className="text-gray-600">
          Aquí está el resumen de tu cuenta
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index} hover>
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">{stat.title}</p>
                  <p className={`text-2xl font-bold ${stat.color} mb-1`}>
                    {stat.value}
                  </p>
                  <p className="text-xs text-gray-500">{stat.subtitle}</p>
                </div>
                <div className={`p-3 rounded-lg bg-gray-50 ${stat.color}`}>
                  <Icon className="w-6 h-6" />
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {nextReservation && (
        <Card>
          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            Próxima Reserva
          </h2>
          <div className="flex items-center justify-between p-4 bg-primary-50 rounded-lg">
            <div>
              <p className="font-semibold text-gray-900">
                {nextReservation.courtName}
              </p>
              <p className="text-sm text-gray-600">
                {format(new Date(nextReservation.date), "EEEE, dd 'de' MMMM", {
                  locale: es,
                })}
              </p>
              <p className="text-sm text-gray-600">
                {nextReservation.time} - {nextReservation.duration} horas
              </p>
            </div>
            <div className="px-4 py-2 bg-primary-600 text-white rounded-lg font-medium">
              {nextReservation.status === "confirmed" ? "Confirmada" : "Pendiente"}
            </div>
          </div>
        </Card>
      )}
    </div>
  );
}

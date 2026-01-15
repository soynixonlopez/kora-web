"use client";

import { Card } from "@/components/ui/Card";
import {
  Users,
  Calendar,
  MapPin,
  DollarSign,
  TrendingUp,
  Activity,
} from "lucide-react";
import { mockUsers, mockReservations, mockCourts } from "@/lib/mockData";

export default function AdminDashboardPage() {
  const stats = [
    {
      title: "Usuarios Totales",
      value: mockUsers.length,
      icon: Users,
      color: "text-blue-600",
      bgColor: "bg-blue-50",
    },
    {
      title: "Reservas Activas",
      value: mockReservations.filter((r) => r.status === "confirmed").length,
      icon: Calendar,
      color: "text-green-600",
      bgColor: "bg-green-50",
    },
    {
      title: "Canchas Disponibles",
      value: mockCourts.filter((c) => c.status === "available").length,
      icon: MapPin,
      color: "text-purple-600",
      bgColor: "bg-purple-50",
    },
    {
      title: "Ingresos del Mes",
      value: "$12,450",
      icon: DollarSign,
      color: "text-yellow-600",
      bgColor: "bg-yellow-50",
    },
    {
      title: "Crecimiento",
      value: "+12.5%",
      icon: TrendingUp,
      color: "text-green-600",
      bgColor: "bg-green-50",
    },
    {
      title: "Actividad Hoy",
      value: "24",
      icon: Activity,
      color: "text-primary-600",
      bgColor: "bg-primary-50",
    },
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Dashboard de Administración
        </h1>
        <p className="text-gray-600">
          Resumen general de la plataforma
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index} hover>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">{stat.title}</p>
                  <p className="text-3xl font-bold text-gray-900">
                    {stat.value}
                  </p>
                </div>
                <div className={`p-4 rounded-lg ${stat.bgColor}`}>
                  <Icon className={`w-8 h-8 ${stat.color}`} />
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            Reservas Recientes
          </h2>
          <div className="space-y-3">
            {mockReservations.slice(0, 5).map((reservation) => (
              <div
                key={reservation.id}
                className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
              >
                <div>
                  <p className="font-medium text-gray-900">
                    {reservation.courtName}
                  </p>
                  <p className="text-sm text-gray-600">
                    {reservation.date} - {reservation.time}
                  </p>
                </div>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-medium ${
                    reservation.status === "confirmed"
                      ? "bg-green-100 text-green-700"
                      : "bg-gray-100 text-gray-700"
                  }`}
                >
                  {reservation.status}
                </span>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            Canchas por Estado
          </h2>
          <div className="space-y-3">
            {mockCourts.map((court) => (
              <div
                key={court.id}
                className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
              >
                <div>
                  <p className="font-medium text-gray-900">{court.name}</p>
                  <p className="text-sm text-gray-600">{court.type}</p>
                </div>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-medium ${
                    court.status === "available"
                      ? "bg-green-100 text-green-700"
                      : court.status === "occupied"
                      ? "bg-red-100 text-red-700"
                      : "bg-yellow-100 text-yellow-700"
                  }`}
                >
                  {court.status}
                </span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}

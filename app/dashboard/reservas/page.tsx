"use client";

import { useAuth } from "@/hooks/useAuth";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { mockReservations } from "@/lib/mockData";
import { format } from "date-fns";
import { es } from "date-fns/locale";
import { Calendar, Clock, MapPin, X } from "lucide-react";
import Link from "next/link";

export default function ReservasPage() {
  const { user } = useAuth();

  const userReservations = mockReservations.filter(
    (r) => r.userId === user?.id
  );

  const handleCancel = (id: string) => {
    // En producción, esto sería una llamada API
    alert(`Reserva ${id} cancelada (demo)`);
  };

  const getStatusBadge = (status: string) => {
    const styles = {
      confirmed: "bg-green-100 text-green-700",
      cancelled: "bg-red-100 text-red-700",
      completed: "bg-gray-100 text-gray-700",
    };
    return styles[status as keyof typeof styles] || styles.confirmed;
  };

  const getStatusText = (status: string) => {
    const texts = {
      confirmed: "Confirmada",
      cancelled: "Cancelada",
      completed: "Completada",
    };
    return texts[status as keyof typeof texts] || status;
  };

  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Mis Reservas
        </h1>
        <p className="text-gray-600">
          Gestiona todas tus reservas activas y pasadas
        </p>
      </div>

      {userReservations.length === 0 ? (
        <Card>
          <div className="text-center py-12">
            <Calendar className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              No tienes reservas
            </h3>
            <p className="text-gray-600 mb-6">
              Comienza reservando tu primera cancha
            </p>
            <Link href="/dashboard/reservar">
              <Button>Reservar Cancha</Button>
            </Link>
          </div>
        </Card>
      ) : (
        <div className="space-y-4">
          {userReservations.map((reservation) => (
            <Card key={reservation.id} hover>
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-1">
                        {reservation.courtName}
                      </h3>
                      <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                        <div className="flex items-center">
                          <Calendar className="w-4 h-4 mr-1" />
                          {format(new Date(reservation.date), "EEEE, dd 'de' MMMM yyyy", {
                            locale: es,
                          })}
                        </div>
                        <div className="flex items-center">
                          <Clock className="w-4 h-4 mr-1" />
                          {reservation.time} ({reservation.duration} horas)
                        </div>
                        <div className="flex items-center">
                          <MapPin className="w-4 h-4 mr-1" />
                          Cancha {reservation.courtId}
                        </div>
                      </div>
                    </div>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusBadge(
                        reservation.status
                      )}`}
                    >
                      {getStatusText(reservation.status)}
                    </span>
                  </div>
                </div>

                {reservation.status === "confirmed" && (
                  <div className="flex gap-2">
                    <Button
                      variant="danger"
                      size="sm"
                      onClick={() => handleCancel(reservation.id)}
                    >
                      <X className="w-4 h-4 mr-2" />
                      Cancelar
                    </Button>
                  </div>
                )}
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

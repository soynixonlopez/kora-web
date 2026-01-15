"use client";

import { useState, useMemo } from "react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { mockCourts, mockReservations } from "@/lib/mockData";
import { Calendar, Clock, MapPin, CheckCircle, XCircle } from "lucide-react";
import { format, addDays, isSameDay } from "date-fns";
import { es } from "date-fns/locale";

const timeSlots = [
  "08:00",
  "09:00",
  "10:00",
  "11:00",
  "12:00",
  "13:00",
  "14:00",
  "15:00",
  "16:00",
  "17:00",
  "18:00",
  "19:00",
  "20:00",
  "21:00",
  "22:00",
];

export default function ReservarPage() {
  const [selectedDate, setSelectedDate] = useState(
    format(new Date(), "yyyy-MM-dd")
  );
  const [selectedTime, setSelectedTime] = useState("");
  const [selectedCourt, setSelectedCourt] = useState<string | null>(null);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleReserve = () => {
    if (selectedCourt && selectedTime && selectedDate) {
      setShowSuccess(true);
      setTimeout(() => {
        setShowSuccess(false);
        setSelectedCourt(null);
        setSelectedTime("");
      }, 3000);
    }
  };

  const availableDates = Array.from({ length: 14 }, (_, i) =>
    addDays(new Date(), i)
  );

  // Filtrar canchas disponibles según fecha y hora seleccionada
  const availableCourts = useMemo(() => {
    if (!selectedDate || !selectedTime) {
      return mockCourts;
    }

    const selectedDateObj = new Date(selectedDate);
    
    // Verificar qué canchas están ocupadas en esa fecha y hora
    const occupiedCourtIds = mockReservations
      .filter((reservation) => {
        const reservationDate = new Date(reservation.date);
        return (
          isSameDay(reservationDate, selectedDateObj) &&
          reservation.time === selectedTime &&
          reservation.status === "confirmed"
        );
      })
      .map((reservation) => reservation.courtId);

    return mockCourts.map((court) => ({
      ...court,
      isAvailableAtTime: !occupiedCourtIds.includes(court.id),
    }));
  }, [selectedDate, selectedTime]);

  const getCourtTypeColor = (type: string) => {
    const colors: Record<string, string> = {
      fútbol: "bg-green-100 text-green-700",
      tenis: "bg-blue-100 text-blue-700",
      básquet: "bg-orange-100 text-orange-700",
      vóley: "bg-purple-100 text-purple-700",
    };
    return colors[type] || "bg-gray-100 text-gray-700";
  };

  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Reservar Cancha
        </h1>
        <p className="text-gray-600">
          Selecciona la fecha, hora y cancha para tu reserva
        </p>
      </div>

      {showSuccess && (
        <div className="bg-green-50 border border-green-200 text-green-800 px-4 py-3 rounded-lg flex items-center">
          <CheckCircle className="w-5 h-5 mr-2" />
          <span>¡Reserva realizada con éxito!</span>
        </div>
      )}

      {/* Calendario y Hora - Arriba */}
      <Card>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Selector de Fecha */}
          <div>
            <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
              <Calendar className="w-5 h-5 mr-2 text-primary-600" />
              Fecha
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3 gap-2 max-h-64 overflow-y-auto">
              {availableDates.map((date) => {
                const dateStr = format(date, "yyyy-MM-dd");
                const isSelected = selectedDate === dateStr;
                const isToday =
                  format(date, "yyyy-MM-dd") === format(new Date(), "yyyy-MM-dd");
                return (
                  <button
                    key={dateStr}
                    onClick={() => {
                      setSelectedDate(dateStr);
                      setSelectedCourt(null);
                    }}
                    className={`text-left px-4 py-3 rounded-lg transition-colors ${
                      isSelected
                        ? "bg-primary-600 text-white"
                        : "bg-gray-50 hover:bg-gray-100 text-gray-700"
                    }`}
                  >
                    <div className="font-medium text-sm">
                      {format(date, "EEEE", { locale: es })}
                    </div>
                    <div className="text-xs mt-1">
                      {format(date, "dd MMM", { locale: es })}
                      {isToday && " (Hoy)"}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Selector de Hora */}
          <div>
            <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
              <Clock className="w-5 h-5 mr-2 text-primary-600" />
              Hora
            </h2>
            <div className="grid grid-cols-4 sm:grid-cols-5 lg:grid-cols-4 xl:grid-cols-5 gap-2 max-h-64 overflow-y-auto">
              {timeSlots.map((time) => (
                <button
                  key={time}
                  onClick={() => {
                    setSelectedTime(time);
                    setSelectedCourt(null);
                  }}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    selectedTime === time
                      ? "bg-primary-600 text-white"
                      : "bg-gray-50 hover:bg-gray-100 text-gray-700"
                  }`}
                >
                  {time}
                </button>
              ))}
            </div>
          </div>
        </div>
      </Card>

      {/* Canchas Disponibles - Abajo */}
      {selectedDate && selectedTime ? (
        <div>
          <div className="mb-4">
            <h2 className="text-xl font-semibold text-gray-900">
              Canchas Disponibles
            </h2>
            <p className="text-gray-600 text-sm">
              {format(new Date(selectedDate), "EEEE, dd 'de' MMMM", {
                locale: es,
              })}{" "}
              a las {selectedTime}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {availableCourts.map((court) => {
              const isSelected = selectedCourt === court.id;
              const isAvailable = court.isAvailableAtTime && court.status === "available";
              return (
                <Card
                  key={court.id}
                  hover
                  className={`cursor-pointer transition-all ${
                    isSelected ? "ring-2 ring-primary-600" : ""
                  } ${!isAvailable ? "opacity-60" : ""}`}
                  onClick={() => isAvailable && setSelectedCourt(court.id)}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-1">
                        {court.name}
                      </h3>
                      <span
                        className={`inline-block px-2 py-1 rounded text-xs font-medium ${getCourtTypeColor(
                          court.type
                        )}`}
                      >
                        {court.type}
                      </span>
                    </div>
                    {isAvailable ? (
                      <CheckCircle className="w-6 h-6 text-green-600" />
                    ) : (
                      <XCircle className="w-6 h-6 text-red-600" />
                    )}
                  </div>

                  <div className="flex items-center text-sm text-gray-600 mb-4">
                    <MapPin className="w-4 h-4 mr-1" />
                    <span>Cancha {court.id}</span>
                  </div>

                  <div
                    className={`px-3 py-2 rounded-lg text-sm font-medium text-center ${
                      isAvailable
                        ? "bg-green-50 text-green-700"
                        : "bg-red-50 text-red-700"
                    }`}
                  >
                    {isAvailable ? "Disponible" : "Ocupada"}
                  </div>
                </Card>
              );
            })}
          </div>

          {selectedCourt && (
            <div className="mt-6">
              <Card className="bg-primary-50 border-primary-200">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  Resumen de Reserva
                </h3>
                <div className="space-y-2 text-gray-700 mb-4">
                  <p>
                    <strong>Cancha:</strong>{" "}
                    {mockCourts.find((c) => c.id === selectedCourt)?.name}
                  </p>
                  <p>
                    <strong>Fecha:</strong>{" "}
                    {format(new Date(selectedDate), "EEEE, dd 'de' MMMM", {
                      locale: es,
                    })}
                  </p>
                  <p>
                    <strong>Hora:</strong> {selectedTime}
                  </p>
                </div>
                <Button
                  onClick={handleReserve}
                  className="w-full"
                  size="lg"
                >
                  Confirmar Reserva
                </Button>
              </Card>
            </div>
          )}
        </div>
      ) : (
        <Card>
          <div className="text-center py-12">
            <Calendar className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Selecciona fecha y hora
            </h3>
            <p className="text-gray-600">
              Elige una fecha y hora para ver las canchas disponibles
            </p>
          </div>
        </Card>
      )}
    </div>
  );
}

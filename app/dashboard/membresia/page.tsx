"use client";

import { useAuth } from "@/hooks/useAuth";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { membershipPlans } from "@/lib/mockData";
import { format } from "date-fns";
import { es } from "date-fns/locale";
import {
  CheckCircle,
  XCircle,
  CreditCard,
  Clock,
  TrendingUp,
} from "lucide-react";

export default function MembresiaPage() {
  const { user } = useAuth();
  const membership = user?.membership;
  const currentPlan = membership
    ? membershipPlans[membership.plan]
    : null;

  const progressPercentage = membership
    ? (membership.hoursUsed / membership.hoursLimit) * 100
    : 0;

  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Mi Membresía
        </h1>
        <p className="text-gray-600">
          Gestiona tu plan y consulta el uso de horas
        </p>
      </div>

      {membership && currentPlan ? (
        <>
          <Card>
            <div className="flex items-start justify-between mb-6">
              <div>
                <div className="flex items-center mb-2">
                  {membership.status === "active" ? (
                    <CheckCircle className="w-6 h-6 text-green-600 mr-2" />
                  ) : (
                    <XCircle className="w-6 h-6 text-red-600 mr-2" />
                  )}
                  <h2 className="text-2xl font-bold text-gray-900">
                    Plan {currentPlan.name}
                  </h2>
                </div>
                <p className="text-gray-600">
                  Estado:{" "}
                  <span
                    className={`font-semibold ${
                      membership.status === "active"
                        ? "text-green-600"
                        : "text-red-600"
                    }`}
                  >
                    {membership.status === "active" ? "Activa" : "Inactiva"}
                  </span>
                </p>
              </div>
              <div className="text-right">
                <p className="text-3xl font-bold text-primary-600">
                  ${currentPlan.price}
                </p>
                <p className="text-sm text-gray-600">/mes</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
              <div className="p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center mb-2">
                  <Clock className="w-5 h-5 text-primary-600 mr-2" />
                  <span className="text-sm text-gray-600">Horas Usadas</span>
                </div>
                <p className="text-2xl font-bold text-gray-900">
                  {membership.hoursUsed} / {membership.hoursLimit}
                </p>
              </div>
              <div className="p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center mb-2">
                  <TrendingUp className="w-5 h-5 text-primary-600 mr-2" />
                  <span className="text-sm text-gray-600">Progreso</span>
                </div>
                <p className="text-2xl font-bold text-gray-900">
                  {Math.round(progressPercentage)}%
                </p>
              </div>
              <div className="p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center mb-2">
                  <CreditCard className="w-5 h-5 text-primary-600 mr-2" />
                  <span className="text-sm text-gray-600">Renovación</span>
                </div>
                <p className="text-lg font-semibold text-gray-900">
                  {format(new Date(membership.endDate), "dd MMM yyyy", {
                    locale: es,
                  })}
                </p>
              </div>
            </div>

            <div className="mb-6">
              <div className="flex justify-between text-sm text-gray-600 mb-2">
                <span>Uso de horas</span>
                <span>
                  {membership.hoursUsed} / {membership.hoursLimit} horas
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div
                  className="bg-primary-600 h-3 rounded-full transition-all duration-300"
                  style={{ width: `${Math.min(progressPercentage, 100)}%` }}
                />
              </div>
            </div>

            <div className="border-t border-gray-200 pt-6">
              <h3 className="font-semibold text-gray-900 mb-4">
                Características del Plan
              </h3>
              <ul className="space-y-2">
                {currentPlan.features.map((feature, index) => (
                  <li key={index} className="flex items-center text-gray-700">
                    <CheckCircle className="w-5 h-5 text-green-600 mr-2 flex-shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex gap-4">
              <Button>Renovar Membresía</Button>
              <Button variant="outline">Cambiar Plan</Button>
            </div>
          </Card>
        </>
      ) : (
        <Card>
          <div className="text-center py-12">
            <CreditCard className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              No tienes una membresía activa
            </h3>
            <p className="text-gray-600 mb-6">
              Elige un plan para comenzar a reservar canchas
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
              {Object.entries(membershipPlans).map(([key, plan]) => (
                <Card key={key} hover className="text-center">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {plan.name}
                  </h3>
                  <p className="text-3xl font-bold text-primary-600 mb-4">
                    ${plan.price}
                    <span className="text-lg text-gray-600">/mes</span>
                  </p>
                  <ul className="space-y-2 mb-6 text-sm text-gray-600">
                    {plan.features.map((feature, index) => (
                      <li key={index}>{feature}</li>
                    ))}
                  </ul>
                  <Button className="w-full">Seleccionar Plan</Button>
                </Card>
              ))}
            </div>
          </div>
        </Card>
      )}
    </div>
  );
}

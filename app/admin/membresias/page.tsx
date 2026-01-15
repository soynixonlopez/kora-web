"use client";

import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { membershipPlans } from "@/lib/mockData";
import { CreditCard, DollarSign, CheckCircle } from "lucide-react";

export default function MembresiasPage() {
  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Membresías</h1>
        <p className="text-gray-600">
          Configura los planes de membresía disponibles
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {Object.entries(membershipPlans).map(([key, plan]) => (
          <Card key={key} hover>
            <div className="flex items-center mb-4">
              <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mr-3">
                <CreditCard className="w-6 h-6 text-primary-600" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900">{plan.name}</h3>
                <p className="text-2xl font-bold text-primary-600">
                  ${plan.price}
                  <span className="text-sm text-gray-600 font-normal">/mes</span>
                </p>
              </div>
            </div>

            <div className="mb-6">
              <div className="flex items-center mb-2">
                <DollarSign className="w-4 h-4 text-gray-400 mr-2" />
                <span className="text-sm text-gray-600">Límite de horas</span>
              </div>
              <p className="text-2xl font-bold text-gray-900">
                {plan.hoursLimit} horas
              </p>
            </div>

            <div className="mb-6">
              <h4 className="font-semibold text-gray-900 mb-3">
                Características
              </h4>
              <ul className="space-y-2">
                {plan.features.map((feature, index) => (
                  <li key={index} className="flex items-center text-sm text-gray-600">
                    <CheckCircle className="w-4 h-4 text-green-600 mr-2 flex-shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex gap-2">
              <Button variant="outline" className="flex-1">
                Editar Plan
              </Button>
              <Button variant="primary" className="flex-1">
                Configurar
              </Button>
            </div>
          </Card>
        ))}
      </div>

      <Card>
        <h2 className="text-xl font-semibold text-gray-900 mb-4">
          Estadísticas de Membresías
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center p-4 bg-gray-50 rounded-lg">
            <p className="text-sm text-gray-600 mb-1">Total Activas</p>
            <p className="text-3xl font-bold text-gray-900">24</p>
          </div>
          <div className="text-center p-4 bg-gray-50 rounded-lg">
            <p className="text-sm text-gray-600 mb-1">Ingresos Mensuales</p>
            <p className="text-3xl font-bold text-green-600">$1,416</p>
          </div>
          <div className="text-center p-4 bg-gray-50 rounded-lg">
            <p className="text-sm text-gray-600 mb-1">Plan Más Popular</p>
            <p className="text-2xl font-bold text-primary-600">Premium</p>
          </div>
        </div>
      </Card>
    </div>
  );
}

"use client";

import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import {
  BarChart3,
  TrendingUp,
  Users,
  Calendar,
  DollarSign,
} from "lucide-react";

export default function ReportesPage() {
  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Reportes</h1>
          <p className="text-gray-600">
            Análisis y estadísticas de la plataforma
          </p>
        </div>
        <Button>
          <BarChart3 className="w-4 h-4 mr-2" />
          Exportar Reporte
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-blue-50 rounded-lg">
              <Users className="w-6 h-6 text-blue-600" />
            </div>
            <TrendingUp className="w-5 h-5 text-green-600" />
          </div>
          <p className="text-sm text-gray-600 mb-1">Nuevos Usuarios</p>
          <p className="text-2xl font-bold text-gray-900">+12.5%</p>
          <p className="text-xs text-gray-500 mt-1">vs mes anterior</p>
        </Card>

        <Card>
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-green-50 rounded-lg">
              <Calendar className="w-6 h-6 text-green-600" />
            </div>
            <TrendingUp className="w-5 h-5 text-green-600" />
          </div>
          <p className="text-sm text-gray-600 mb-1">Reservas Totales</p>
          <p className="text-2xl font-bold text-gray-900">+8.2%</p>
          <p className="text-xs text-gray-500 mt-1">vs mes anterior</p>
        </Card>

        <Card>
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-yellow-50 rounded-lg">
              <DollarSign className="w-6 h-6 text-yellow-600" />
            </div>
            <TrendingUp className="w-5 h-5 text-green-600" />
          </div>
          <p className="text-sm text-gray-600 mb-1">Ingresos</p>
          <p className="text-2xl font-bold text-gray-900">+15.3%</p>
          <p className="text-xs text-gray-500 mt-1">vs mes anterior</p>
        </Card>

        <Card>
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-purple-50 rounded-lg">
              <BarChart3 className="w-6 h-6 text-purple-600" />
            </div>
            <TrendingUp className="w-5 h-5 text-green-600" />
          </div>
          <p className="text-sm text-gray-600 mb-1">Tasa de Conversión</p>
          <p className="text-2xl font-bold text-gray-900">68%</p>
          <p className="text-xs text-gray-500 mt-1">usuarios activos</p>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            Reservas por Mes
          </h2>
          <div className="h-64 flex items-center justify-center bg-gray-50 rounded-lg">
            <p className="text-gray-500">Gráfico de reservas (demo)</p>
          </div>
        </Card>

        <Card>
          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            Distribución de Membresías
          </h2>
          <div className="h-64 flex items-center justify-center bg-gray-50 rounded-lg">
            <p className="text-gray-500">Gráfico de membresías (demo)</p>
          </div>
        </Card>
      </div>
    </div>
  );
}

"use client";

import { useState } from "react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { mockCourts } from "@/lib/mockData";
import { Plus, Edit, Trash2, MapPin } from "lucide-react";

export default function CanchasPage() {
  const [courts, setCourts] = useState(mockCourts);
  const [isEditing, setIsEditing] = useState(false);
  const [editingCourt, setEditingCourt] = useState<any>(null);
  const [formData, setFormData] = useState({
    name: "",
    type: "fútbol",
    status: "available",
  });

  const handleAdd = () => {
    setIsEditing(true);
    setEditingCourt(null);
    setFormData({ name: "", type: "fútbol", status: "available" });
  };

  const handleEdit = (court: any) => {
    setIsEditing(true);
    setEditingCourt(court);
    setFormData({
      name: court.name,
      type: court.type,
      status: court.status,
    });
  };

  const handleSave = () => {
    if (editingCourt) {
      setCourts(
        courts.map((c) =>
          c.id === editingCourt.id ? { ...c, ...formData } : c
        )
      );
    } else {
      const newCourt = {
        id: `c${courts.length + 1}`,
        ...formData,
      };
      setCourts([...courts, newCourt]);
    }
    setIsEditing(false);
    setEditingCourt(null);
  };

  const handleDelete = (id: string) => {
    if (confirm("¿Estás seguro de eliminar esta cancha?")) {
      setCourts(courts.filter((c) => c.id !== id));
    }
  };

  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      available: "bg-green-100 text-green-700",
      occupied: "bg-red-100 text-red-700",
      maintenance: "bg-yellow-100 text-yellow-700",
    };
    return colors[status] || "bg-gray-100 text-gray-700";
  };

  const getTypeColor = (type: string) => {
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
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Canchas</h1>
          <p className="text-gray-600">
            Gestiona las canchas disponibles en el sistema
          </p>
        </div>
        <Button onClick={handleAdd}>
          <Plus className="w-4 h-4 mr-2" />
          Nueva Cancha
        </Button>
      </div>

      {isEditing && (
        <Card>
          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            {editingCourt ? "Editar Cancha" : "Nueva Cancha"}
          </h2>
          <div className="space-y-4">
            <Input
              label="Nombre"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              placeholder="Nombre de la cancha"
            />
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                Tipo
              </label>
              <select
                value={formData.type}
                onChange={(e) =>
                  setFormData({ ...formData, type: e.target.value })
                }
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                <option value="fútbol">Fútbol</option>
                <option value="tenis">Tenis</option>
                <option value="básquet">Básquet</option>
                <option value="vóley">Vóley</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                Estado
              </label>
              <select
                value={formData.status}
                onChange={(e) =>
                  setFormData({ ...formData, status: e.target.value })
                }
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                <option value="available">Disponible</option>
                <option value="occupied">Ocupada</option>
                <option value="maintenance">Mantenimiento</option>
              </select>
            </div>
            <div className="flex gap-3">
              <Button onClick={handleSave}>Guardar</Button>
              <Button
                variant="outline"
                onClick={() => {
                  setIsEditing(false);
                  setEditingCourt(null);
                }}
              >
                Cancelar
              </Button>
            </div>
          </div>
        </Card>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {courts.map((court) => (
          <Card key={court.id} hover>
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center">
                <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mr-3">
                  <MapPin className="w-6 h-6 text-primary-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">{court.name}</h3>
                  <span
                    className={`inline-block mt-1 px-2 py-1 rounded text-xs font-medium ${getTypeColor(
                      court.type
                    )}`}
                  >
                    {court.type}
                  </span>
                </div>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span
                className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(
                  court.status
                )}`}
              >
                {court.status === "available"
                  ? "Disponible"
                  : court.status === "occupied"
                  ? "Ocupada"
                  : "Mantenimiento"}
              </span>
              <div className="flex gap-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleEdit(court)}
                >
                  <Edit className="w-4 h-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleDelete(court.id)}
                >
                  <Trash2 className="w-4 h-4 text-red-600" />
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

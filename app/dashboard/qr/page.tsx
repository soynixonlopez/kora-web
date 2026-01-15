"use client";

import { useAuth } from "@/hooks/useAuth";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { QRCodeSVG } from "qrcode.react";
import { Download, RefreshCw, QrCode } from "lucide-react";
import { useState } from "react";

export default function QRPage() {
  const { user } = useAuth();
  const [qrValue, setQrValue] = useState(
    `CURAWEB-${user?.id}-${Date.now()}`
  );

  const handleRefresh = () => {
    setQrValue(`CURAWEB-${user?.id}-${Date.now()}`);
  };

  const handleDownload = () => {
    const svg = document.getElementById("qr-code");
    if (svg) {
      const svgData = new XMLSerializer().serializeToString(svg);
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");
      const img = new Image();
      img.onload = () => {
        canvas.width = img.width;
        canvas.height = img.height;
        ctx?.drawImage(img, 0, 0);
        const pngFile = canvas.toDataURL("image/png");
        const downloadLink = document.createElement("a");
        downloadLink.download = `curaweb-qr-${user?.id}.png`;
        downloadLink.href = pngFile;
        downloadLink.click();
      };
      img.src = "data:image/svg+xml;base64," + btoa(svgData);
    }
  };

  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Mi Código QR</h1>
        <p className="text-gray-600">
          Muestra este código QR para acceder a las canchas reservadas
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card>
          <div className="text-center">
            <div className="flex items-center justify-center mb-6">
              <div className="p-4 bg-primary-100 rounded-full">
                <QrCode className="w-8 h-8 text-primary-600" />
              </div>
            </div>
            <div className="bg-white p-8 rounded-xl border-2 border-dashed border-gray-200 inline-block mb-6">
              <QRCodeSVG
                id="qr-code"
                value={qrValue}
                size={256}
                level="H"
                includeMargin={true}
                className="mx-auto"
              />
            </div>
            <div className="space-y-4">
              <div className="p-4 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-600 mb-1">Código de Acceso</p>
                <p className="font-mono text-sm font-semibold text-gray-900 break-all">
                  {qrValue}
                </p>
              </div>
              <div className="flex gap-3 justify-center">
                <Button onClick={handleRefresh} variant="outline">
                  <RefreshCw className="w-4 h-4 mr-2" />
                  Actualizar
                </Button>
                <Button onClick={handleDownload} variant="primary">
                  <Download className="w-4 h-4 mr-2" />
                  Descargar
                </Button>
              </div>
            </div>
          </div>
        </Card>

        <Card>
          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            Instrucciones de Uso
          </h2>
          <div className="space-y-4">
            <div className="flex items-start">
              <div className="flex-shrink-0 w-8 h-8 bg-primary-100 text-primary-600 rounded-full flex items-center justify-center font-semibold mr-3">
                1
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-1">
                  Presenta tu QR
                </h3>
                <p className="text-gray-600 text-sm">
                  Muestra este código QR al personal de la cancha al llegar a
                  tu reserva.
                </p>
              </div>
            </div>
            <div className="flex items-start">
              <div className="flex-shrink-0 w-8 h-8 bg-primary-100 text-primary-600 rounded-full flex items-center justify-center font-semibold mr-3">
                2
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-1">
                  Escaneo Rápido
                </h3>
                <p className="text-gray-600 text-sm">
                  El código será escaneado para verificar tu reserva y
                  membresía activa.
                </p>
              </div>
            </div>
            <div className="flex items-start">
              <div className="flex-shrink-0 w-8 h-8 bg-primary-100 text-primary-600 rounded-full flex items-center justify-center font-semibold mr-3">
                3
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-1">
                  Acceso Confirmado
                </h3>
                <p className="text-gray-600 text-sm">
                  Una vez verificado, tendrás acceso inmediato a la cancha
                  reservada.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-6 p-4 bg-primary-50 rounded-lg border border-primary-200">
            <p className="text-sm text-primary-800">
              <strong>Nota:</strong> Este código QR es único y se actualiza
              periódicamente por seguridad. Asegúrate de tener la versión más
              reciente.
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
}

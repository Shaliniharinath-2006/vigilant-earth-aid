import { useState, useEffect } from "react";
import { MapPin, ZoomIn, ZoomOut, Layers, Navigation } from "lucide-react";
import { Button } from "@/components/ui/button";

interface MapMarker {
  id: string;
  lat: number;
  lng: number;
  type: "pollution" | "flood" | "fire" | "chemical" | "safe" | "case";
  label: string;
  severity?: "low" | "medium" | "high" | "critical";
}

interface InteractiveMapProps {
  markers?: MapMarker[];
  center?: { lat: number; lng: number };
  zoom?: number;
  onMarkerClick?: (marker: MapMarker) => void;
  height?: string;
}

// Simulated map with CSS-based visualization
export function InteractiveMap({
  markers = [],
  center = { lat: 28.6139, lng: 77.209 }, // Default: New Delhi
  zoom = 12,
  onMarkerClick,
  height = "400px",
}: InteractiveMapProps) {
  const [currentZoom, setCurrentZoom] = useState(zoom);
  const [currentCenter, setCurrentCenter] = useState(center);
  const [selectedMarker, setSelectedMarker] = useState<MapMarker | null>(null);

  // Generate mock markers if none provided
  const displayMarkers = markers.length > 0 ? markers : [
    { id: "1", lat: 28.6139, lng: 77.209, type: "pollution" as const, label: "Industrial Zone", severity: "high" as const },
    { id: "2", lat: 28.6229, lng: 77.219, type: "safe" as const, label: "Residential Area", severity: "low" as const },
    { id: "3", lat: 28.6049, lng: 77.199, type: "flood" as const, label: "Low-lying Area", severity: "medium" as const },
    { id: "4", lat: 28.6339, lng: 77.229, type: "safe" as const, label: "Green Zone", severity: "low" as const },
    { id: "5", lat: 28.5939, lng: 77.189, type: "chemical" as const, label: "Chemical Plant", severity: "critical" as const },
  ];

  const severityColors = {
    low: "bg-success",
    medium: "bg-warning",
    high: "bg-danger",
    critical: "bg-danger animate-pulse",
  };

  const typeIcons = {
    pollution: "💨",
    flood: "🌊",
    fire: "🔥",
    chemical: "☣️",
    safe: "✅",
    case: "⚖️",
  };

  const handleZoomIn = () => setCurrentZoom((z) => Math.min(z + 1, 20));
  const handleZoomOut = () => setCurrentZoom((z) => Math.max(z - 1, 1));

  const handleMarkerClick = (marker: MapMarker) => {
    setSelectedMarker(marker);
    onMarkerClick?.(marker);
  };

  // Calculate marker positions relative to map container
  const getMarkerPosition = (marker: MapMarker) => {
    const latDiff = (marker.lat - currentCenter.lat) * (currentZoom * 50);
    const lngDiff = (marker.lng - currentCenter.lng) * (currentZoom * 50);
    return {
      top: `calc(50% - ${latDiff}px)`,
      left: `calc(50% + ${lngDiff}px)`,
    };
  };

  return (
    <div className="relative rounded-xl overflow-hidden border border-border shadow-lg" style={{ height }}>
      {/* Realistic Map Background */}
      <div className="absolute inset-0">
        {/* Base terrain layer */}
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-50 via-amber-50 to-blue-100" />
        
        {/* Topographic contour lines */}
        <div 
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `
              repeating-linear-gradient(0deg, transparent, transparent 35px, rgba(0,0,0,0.15) 35px, rgba(0,0,0,0.15) 36px),
              repeating-linear-gradient(90deg, transparent, transparent 35px, rgba(0,0,0,0.15) 35px, rgba(0,0,0,0.15) 36px),
              repeating-linear-gradient(45deg, transparent, transparent 70px, rgba(0,0,0,0.08) 70px, rgba(0,0,0,0.08) 71px)
            `,
          }}
        />
        
        {/* Urban areas */}
        <div className="absolute top-1/3 left-1/3 w-48 h-48 bg-gray-200/60 rounded-lg shadow-inner" />
        <div className="absolute bottom-1/4 right-1/4 w-32 h-32 bg-gray-200/50 rounded-lg shadow-inner" />
        
        {/* Green spaces / parks */}
        <div className="absolute top-1/4 right-1/3 w-40 h-40 bg-emerald-200/50 rounded-full blur-sm" />
        <div className="absolute bottom-1/3 left-1/4 w-32 h-32 bg-emerald-300/40 rounded-full blur-sm" />
        
        {/* Major roads network */}
        <div className="absolute inset-0">
          {/* Highways */}
          <div className="absolute top-1/3 left-0 right-0 h-2 bg-amber-600/40 shadow-md" style={{ transform: 'rotate(-2deg)' }} />
          <div className="absolute top-2/3 left-0 right-0 h-2 bg-amber-600/40 shadow-md" style={{ transform: 'rotate(1deg)' }} />
          <div className="absolute left-1/3 top-0 bottom-0 w-2 bg-amber-600/40 shadow-md" style={{ transform: 'rotate(-1deg)' }} />
          <div className="absolute left-2/3 top-0 bottom-0 w-2 bg-amber-600/40 shadow-md" style={{ transform: 'rotate(2deg)' }} />
          
          {/* Arterial roads */}
          <div className="absolute top-1/4 left-0 right-0 h-1 bg-gray-500/30" />
          <div className="absolute top-1/2 left-0 right-0 h-1 bg-gray-500/30" />
          <div className="absolute top-3/4 left-0 right-0 h-1 bg-gray-500/30" />
          <div className="absolute left-1/4 top-0 bottom-0 w-1 bg-gray-500/30" />
          <div className="absolute left-1/2 top-0 bottom-0 w-1 bg-gray-500/30" />
          <div className="absolute left-3/4 top-0 bottom-0 w-1 bg-gray-500/30" />
        </div>

        {/* Rivers and water bodies */}
        <div className="absolute top-1/2 left-0 right-0 h-8 bg-gradient-to-r from-blue-400/0 via-blue-400/60 to-blue-400/0 blur-[2px]" style={{ transform: 'rotate(-3deg) translateY(-50px)' }} />
        <div className="absolute bottom-20 right-16 w-40 h-32 bg-blue-400/50 rounded-[40%_60%_50%_70%] shadow-inner" />
        <div className="absolute top-16 left-20 w-28 h-20 bg-blue-300/40 rounded-[60%_40%_70%_50%] shadow-inner" />
        
        {/* Industrial zones */}
        <div className="absolute top-10 right-10 w-24 h-24 bg-gray-400/30 border border-gray-500/40" />
      </div>

      {/* Markers */}
      {displayMarkers.map((marker) => {
        const pos = getMarkerPosition(marker);
        return (
          <button
            key={marker.id}
            className={`absolute transform -translate-x-1/2 -translate-y-1/2 z-10 transition-all hover:scale-125 ${
              selectedMarker?.id === marker.id ? "scale-125" : ""
            }`}
            style={{ top: pos.top, left: pos.left }}
            onClick={() => handleMarkerClick(marker)}
          >
            <div className="relative">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm shadow-lg ${
                  severityColors[marker.severity || "low"]
                }`}
              >
                {typeIcons[marker.type]}
              </div>
              {selectedMarker?.id === marker.id && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 bg-card rounded-lg shadow-xl p-3 min-w-[150px] z-20 border border-border">
                  <p className="font-semibold text-sm text-foreground">{marker.label}</p>
                  <p className="text-xs text-muted-foreground capitalize">
                    {marker.type} • {marker.severity}
                  </p>
                </div>
              )}
            </div>
          </button>
        );
      })}

      {/* Controls */}
      <div className="absolute top-4 right-4 flex flex-col gap-2 z-20">
        <Button size="icon" variant="secondary" onClick={handleZoomIn}>
          <ZoomIn className="h-4 w-4" />
        </Button>
        <Button size="icon" variant="secondary" onClick={handleZoomOut}>
          <ZoomOut className="h-4 w-4" />
        </Button>
        <Button size="icon" variant="secondary">
          <Layers className="h-4 w-4" />
        </Button>
        <Button size="icon" variant="secondary">
          <Navigation className="h-4 w-4" />
        </Button>
      </div>

      {/* Legend */}
      <div className="absolute bottom-4 left-4 bg-card/95 backdrop-blur rounded-lg p-3 shadow-lg z-20 border border-border">
        <div className="text-xs font-semibold text-foreground mb-2">Map Legend</div>
        <div className="grid grid-cols-2 gap-2 text-xs">
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 rounded-full bg-success" />
            <span className="text-muted-foreground">Safe</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 rounded-full bg-warning" />
            <span className="text-muted-foreground">Moderate</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 rounded-full bg-danger" />
            <span className="text-muted-foreground">High Risk</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 rounded-full bg-danger animate-pulse" />
            <span className="text-muted-foreground">Critical</span>
          </div>
        </div>
      </div>

      {/* Coordinates Display */}
      <div className="absolute top-4 left-4 bg-card/95 backdrop-blur rounded-lg px-3 py-2 shadow-lg z-20 border border-border">
        <div className="text-xs text-muted-foreground">
          <span className="font-mono">
            {currentCenter.lat.toFixed(4)}, {currentCenter.lng.toFixed(4)}
          </span>
          <span className="ml-2">Zoom: {currentZoom}x</span>
        </div>
      </div>
    </div>
  );
}

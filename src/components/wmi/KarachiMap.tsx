import { useEffect, useState } from "react";
import { type Asset, statusPinHex } from "@/lib/wmi-data";
import { Layers } from "lucide-react";

interface Props {
  assets: Asset[];
}

export function KarachiMap({ assets }: Props) {
  const [Mod, setMod] = useState<any>(null);

  useEffect(() => {
    let mounted = true;
    Promise.all([import("react-leaflet"), import("leaflet"), import("leaflet/dist/leaflet.css" as any)]).then(([rl, L]) => {
      if (mounted) setMod({ rl, L: (L as any).default ?? L });
    });
    return () => {
      mounted = false;
    };
  }, []);

  if (!Mod) {
    return (
      <div className="rounded-xl border border-border bg-card overflow-hidden shadow-elevated h-[520px] flex items-center justify-center text-muted-foreground text-sm">
        Loading interactive asset map…
      </div>
    );
  }

  const { MapContainer, TileLayer, Marker, Popup } = Mod.rl;
  const L = Mod.L;

  const createPinIcon = (status: Asset["status"]) => {
    const color = statusPinHex[status];
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="30" height="42" viewBox="0 0 28 38"><path d="M14 0C6.268 0 0 6.268 0 14c0 10.5 14 24 14 24s14-13.5 14-24C28 6.268 21.732 0 14 0z" fill="${color}" stroke="white" stroke-width="1.5"/><circle cx="14" cy="13" r="5" fill="white" fill-opacity="0.95"/></svg>`;
    return L.divIcon({
      html: svg,
      className: "",
      iconSize: [30, 42],
      iconAnchor: [15, 42],
      popupAnchor: [0, -42],
    });
  };

  return (
    <div className="rounded-xl border border-border bg-card overflow-hidden shadow-elevated">
      <div className="px-5 py-3 border-b border-border bg-gradient-to-r from-card to-surface flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-md bg-primary/10 text-primary flex items-center justify-center">
            <Layers className="h-4 w-4" />
          </div>
          <div>
            <h3 className="font-semibold text-primary text-sm">Sindh Asset Registry — Geospatial View</h3>
            <p className="text-[11px] text-muted-foreground">Live OpenStreetMap · Color-coded by WMI lifecycle status</p>
          </div>
        </div>
        <div className="flex flex-wrap gap-3 text-[10px]">
          {Object.entries(statusPinHex).map(([k, v]) => (
            <div key={k} className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full" style={{ background: v }} />
              <span className="text-muted-foreground font-medium">{k}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="h-[520px] w-full relative">
        <MapContainer center={[24.87, 67.05]} zoom={11} style={{ height: "100%", width: "100%" }} scrollWheelZoom={false}>
          <TileLayer
            attribution='&copy; OpenStreetMap contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          {assets.map((a) => (
            <Marker key={a.id} position={[a.lat, a.lng]} icon={createPinIcon(a.status)}>
              <Popup>
                <div className="text-xs">
                  <div className="font-mono text-[10px] text-muted-foreground">{a.id}</div>
                  <div className="font-bold text-sm text-primary">{a.name}</div>
                  <div className="text-muted-foreground">{a.district} · {a.authority}</div>
                  <div className="mt-1"><b>Status:</b> {a.status}</div>
                  <div><b>Potential:</b> PKR {a.potentialPKR?.toLocaleString()}M</div>
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>
    </div>
  );
}

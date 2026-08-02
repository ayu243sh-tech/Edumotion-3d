import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { api } from "@/lib/api";
import { Eye, EyeOff, RotateCcw } from "lucide-react";

export default function ModelViewer() {
  const { modelId } = useParams();
  const [model, setModel] = useState(null);
  const [showLabels, setShowLabels] = useState(true);

  useEffect(() => {
    // Load the model-viewer web component script once
    if (!document.querySelector('script[src*="model-viewer"]')) {
      const script = document.createElement("script");
      script.type = "module";
      script.src = "https://ajax.googleapis.com/ajax/libs/model-viewer/3.5.0/model-viewer.min.js";
      document.head.appendChild(script);
    }
    api.get(`/models3d/${modelId}`).then((r) => setModel(r.data));
  }, [modelId]);

  if (!model) return null;

  return (
    <div className="max-w-5xl mx-auto px-6 py-10">
      <Link to="/" className="text-sm text-[#78716C] hover:text-[#7B1E1E]">← Back to models</Link>

      <div className="mt-4 mb-6">
        <div className="text-xs uppercase tracking-[0.15em] font-mono-em text-[#78716C]">
          Class {model.class_level} · {model.subject}
        </div>
        <h1 className="font-display text-2xl font-bold mt-1">{model.title}</h1>
      </div>

      <div className="flex items-center justify-end gap-3 mb-3">
        <button
          onClick={() => setShowLabels((s) => !s)}
          className="flex items-center gap-2 text-sm font-semibold bg-white border border-[#E7E5E4] rounded-full px-4 py-2 hover:border-[#7B1E1E]"
        >
          {showLabels ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
          {showLabels ? "Hide labels" : "Show labels"}
        </button>
      </div>

      <div className="bg-white rounded-[20px] border border-[#E7E5E4] bento-shadow overflow-hidden">
        {/* eslint-disable-next-line react/no-unknown-property */}
        <model-viewer
          src={model.model_url}
          camera-controls
          auto-rotate
          shadow-intensity="1"
          style={{ width: "100%", height: "60vh", background: "#FAF9F6" }}
        >
          {showLabels &&
            model.hotspots.map((h, i) => (
              <button
                key={`hotspot-${i}`}
                slot={`hotspot-${i}`}
                data-position={h.position}
                data-normal={h.normal}
                className="bg-[#7B1E1E] text-white text-xs font-semibold rounded-full px-3 py-1.5 border-2 border-white shadow-lg whitespace-nowrap"
                style={{ display: "block" }}
              >
                {h.name}
              </button>
            ))}
        </model-viewer>
      </div>

      <p className="text-xs text-[#78716C] mt-3 flex items-center gap-1">
        <RotateCcw className="w-3.5 h-3.5" /> Drag to rotate · Scroll to zoom
      </p>
    </div>
  );
}

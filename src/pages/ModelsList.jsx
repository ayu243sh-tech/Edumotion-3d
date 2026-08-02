import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "@/lib/api";
import SectionHeader from "@/components/SectionHeader";
import { Box } from "lucide-react";

export default function ModelsList() {
  const [models, setModels] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get("/models3d").then((r) => setModels(r.data || [])).finally(() => setLoading(false));
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <SectionHeader number="01" eyebrow="3D MODELS" title="Rotate. Explore. Understand." />
      {loading ? (
        <div className="text-[#78716C] text-sm">Loading...</div>
      ) : models.length === 0 ? (
        <div className="bg-white rounded-[20px] border border-[#E7E5E4] p-10 text-center text-[#78716C]">
          No 3D models available yet.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {models.map((m) => (
            <Link
              key={m.id}
              to={`/models/${m.id}`}
              className="group bg-white rounded-[20px] border border-[#E7E5E4] p-6 hover:-translate-y-1 transition-transform bento-shadow bento-shadow-hover"
            >
              <div className="w-11 h-11 rounded-xl bg-[#E0E7FF] flex items-center justify-center mb-4">
                <Box className="w-5 h-5 text-[#3730A3]" strokeWidth={1.5} />
              </div>
              <div className="text-[10px] uppercase tracking-[0.15em] font-mono-em text-[#78716C] mb-1">
                Class {m.class_level} · {m.subject}
              </div>
              <div className="font-display font-semibold text-base">{m.title}</div>
              <div className="mt-4 text-sm text-[#7B1E1E] font-semibold">Explore in 3D →</div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

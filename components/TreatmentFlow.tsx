import { doctorPortrait } from "@/lib/semantic-images";
import { treatmentFlow } from "@/lib/data";
import SubtleImageCard from "@/components/SubtleImageCard";

const flowImages = [
  "/images/content-images-v5/posture.webp",
  doctorPortrait,
  "/images/rehab/rehab-room-02.jpg",
  "/images/content-images-v5/recovery.webp"
];

export default function TreatmentFlow() {
  return (
    <section className="bg-calm px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-4 lg:grid-cols-4">
          {treatmentFlow.map((item, index) => (
            <SubtleImageCard key={item.step} image={flowImages[index]} className="rounded-[28px] border border-line p-6 shadow-sm">
              <p className="text-sm font-black text-brand-700">{item.step}</p>
              <h3 className="mt-4 text-xl font-black text-ink">{item.title}</h3>
              <p className="mt-3 text-base leading-7 text-muted">{item.description}</p>
            </SubtleImageCard>
          ))}
        </div>
      </div>
    </section>
  );
}

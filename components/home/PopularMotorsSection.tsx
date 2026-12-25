import { MotorCard } from "@/components/ui/MotorCard";
import { motors } from "@/lib/motor-data";

const popularMotorIds = [
  "yamaha-nmax",
  "honda-pcx-160-cbs",
  "yamaha-aerox-standard",
  "honda-vario-125-cbs-iss",
  "yamaha-grand-filano",
  "honda-genio-cbs-sp",
  "yamaha-fazzio",
  "honda-beat-smartkey",
];

const popularMotors = popularMotorIds.flatMap((id) => {
  const motor = motors.find((m) => m.id === id);
  return motor ? [motor] : [];
});

export function PopularMotorsSection() {
  return (
    <section className="py-24 bg-white border-t border-gray-200">
      <div className="max-w-full mx-auto px-6 lg:px-12 xl:px-24">
        <div className="mb-16">
          <h2 className="text-4xl font-light text-[#262626] uppercase tracking-tight">
            Unit <span className="font-bold">Populer</span>
          </h2>
        </div>

        {popularMotors.length === 0 ? (
          <div className="text-center py-24 bg-gray-50 border border-gray-200 rounded-none">
            <p className="text-[#757575] uppercase text-sm font-bold tracking-widest">
              Data belum tersedia
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
            {popularMotors.slice(0, 8).map((motor) => (
              <div key={motor.id}>
                <MotorCard motor={motor} />
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

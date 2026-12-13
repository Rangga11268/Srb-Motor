import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { motors } from "@/lib/motor-data";
import MotorDetailClient from "./MotorDetailClient";

interface PageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return motors.map((motor) => ({ id: motor.id }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const motor = motors.find((m) => m.id === id);

  if (!motor) {
    return {
      title: "Unit Tidak Ditemukan | SRB Motors Bekasi",
    };
  }

  return {
    title: `${motor.name} (${motor.price}) | SRB Motors Bekasi`,
    description: `Beli ${motor.name} resmi di SRB Motors Bekasi. ${motor.description}. Tersedia simulasi kredit DP ringan dan proses cepat.`,
    openGraph: {
      title: `${motor.name} | SRB Motors Bekasi`,
      description: `${motor.brand} ${motor.category} - ${motor.price}. ${motor.description}`,
      images: [{ url: motor.image, alt: motor.name }],
    },
  };
}

export default async function MotorDetailPage({ params }: PageProps) {
  const { id } = await params;
  const motor = motors.find((m) => m.id === id);

  if (!motor) {
    notFound();
  }

  return <MotorDetailClient motor={motor} />;
}

import type { Metadata } from "next";
import { PriceEstimator } from "@/components/PriceEstimator";
export const metadata: Metadata = { title: "Kalkulator Estimasi Harga Website", description: "Perkirakan rentang kebutuhan website berdasarkan tipe, halaman, fitur, dan kebutuhan desain." };
export default function EstimasiPage(){return <PriceEstimator/>;}

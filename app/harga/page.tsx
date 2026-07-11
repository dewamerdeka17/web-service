import type { Metadata } from "next";
import { Pricing } from "@/components/Pricing";
export const metadata: Metadata = { title: "Harga Website", description: "Paket dan faktor harga pembuatan website untuk UMKM dan bisnis kecil." };
export default function HargaPage(){return <Pricing/>;}

import type { Metadata } from "next";
import { Faq } from "@/components/Faq";
export const metadata: Metadata = { title: "FAQ Website UMKM", description: "Jawaban pertanyaan umum tentang domain, hosting, revisi, durasi, pembayaran, dan update website." };
export default function FaqPage(){return <Faq/>;}

import type { Metadata } from "next";
import Link from "next/link";
import { blogPosts } from "@/data/seo";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = { title:"Blog Website UMKM", description:"Panduan praktis tentang website, landing page, katalog, biaya, dan digital presence untuk UMKM.", alternates:{canonical:`${siteConfig.url}/blog`} };
export default function BlogPage(){return <section className="bg-surface py-20"><div className="section-shell"><h1 className="text-4xl font-black text-white sm:text-6xl">Panduan Website untuk UMKM</h1><p className="mt-5 max-w-3xl text-lg leading-8 text-slate-300">Artikel praktis untuk membantu pemilik usaha mengambil keputusan website yang lebih jelas.</p><div className="mt-12 grid gap-5 md:grid-cols-2">{blogPosts.map((post)=><article className="glass-card rounded-3xl p-7" key={post.slug}><p className="text-sm text-slate-500">Diperbarui {post.updated}</p><h2 className="mt-3 text-2xl font-bold text-white"><Link href={`/blog/${post.slug}`}>{post.title}</Link></h2><p className="mt-4 leading-7 text-slate-300">{post.description}</p><Link className="mt-5 inline-block font-bold text-blue-300" href={`/blog/${post.slug}`}>Baca panduan →</Link></article>)}</div></div></section>}

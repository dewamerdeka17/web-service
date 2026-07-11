import Link from "next/link";

export function Breadcrumbs({ items }: { items: { label: string; href?: string }[] }) {
  return <nav aria-label="Breadcrumb" className="mb-8 text-sm text-slate-400"><ol className="flex flex-wrap gap-2">{items.map((item,index)=><li key={item.label} className="flex gap-2">{index ? <span aria-hidden="true">/</span> : null}{item.href ? <Link className="hover:text-white" href={item.href}>{item.label}</Link> : <span aria-current="page">{item.label}</span>}</li>)}</ol></nav>;
}

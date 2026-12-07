import type { FaqItem } from "@/types";

export function FaqList({ items }: { items: FaqItem[] }) {
  return (
    <dl className="mt-10 space-y-6">
      {items.map((item) => (
        <div
          key={item.question}
          className="rounded-xl border border-emerald-900/10 bg-white p-5"
        >
          <dt className="font-semibold text-emerald-950">{item.question}</dt>
          <dd className="mt-2 text-sm leading-relaxed text-emerald-900/70">
            {item.answer}
          </dd>
        </div>
      ))}
    </dl>
  );
}
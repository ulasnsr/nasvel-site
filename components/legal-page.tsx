import type { ReactNode } from "react";
import { Marker } from "./ui";

export function LegalPage({
  marker,
  title,
  updated,
  children,
}: {
  marker: string;
  title: string;
  updated: string;
  children: ReactNode;
}) {
  return (
    <article className="shell grid gap-10 pt-12 pb-24 md:pt-16 lg:grid-cols-12">
      <header className="lg:col-span-4">
        <div className="lg:sticky lg:top-36">
          <Marker>{marker}</Marker>
          <h1 className="mt-6 text-display font-semibold">{title}</h1>
          <p className="label-caps mt-4 text-steel">Son güncelleme: {updated}</p>
        </div>
      </header>
      <div className="max-w-2xl space-y-5 leading-relaxed lg:col-span-7 lg:col-start-6 [&_h2]:mt-12 [&_h2]:border-t [&_h2]:border-line [&_h2]:pt-6 [&_h2]:text-2xl [&_h2]:font-semibold [&_li]:pl-1 [&_ol]:list-decimal [&_ol]:space-y-2 [&_ol]:pl-5 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5 [&_ul]:marker:text-accent">
        {children}
      </div>
    </article>
  );
}

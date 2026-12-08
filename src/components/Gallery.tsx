"use client";

import { useState } from "react";
import Image from "next/image";

export function Gallery({ images, title }: { images: string[]; title: string }) {
  const unique = Array.from(new Set(images.filter(Boolean)));
  const [active, setActive] = useState(0);

  if (unique.length === 0) return null;

  const current = unique[active] ?? unique[0];

  return (
    <div className="space-y-3">
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--bg-soft)] shadow-sm">
        <Image
          src={current}
          alt={title}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 58vw"
          className="object-cover"
        />
      </div>

      {unique.length > 1 && (
        <div className="grid grid-cols-4 gap-2.5 sm:grid-cols-5" role="group" aria-label="Tour gallery thumbnails">
          {unique.slice(0, 5).map((src, i) => {
            const isSelected = i === active;
            return (
              <button
                key={`${src}-${i}`}
                type="button"
                onClick={() => setActive(i)}
                aria-label={`View photo ${i + 1} of ${unique.slice(0, 5).length}`}
                aria-pressed={isSelected}
                className={`relative aspect-[16/10] overflow-hidden rounded-xl border-2 transition ${
                  isSelected
                    ? "border-[var(--secondary)] shadow-xs"
                    : "border-transparent opacity-75 hover:opacity-100"
                }`}
              >
                <Image
                  src={src}
                  alt=""
                  fill
                  sizes="150px"
                  className="object-cover"
                />
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

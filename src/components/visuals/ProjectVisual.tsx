"use client";

import React from "react";
import type { ProjectItem } from "@/data/portfolio";
import { TruDocVisual } from "./TruDocVisual";
import { VerifyShieldVisual } from "./VerifyShieldVisual";
import { AltCredVisual } from "./AltCredVisual";

function Visual({ id }: { id: ProjectItem["id"] }) {
  switch (id) {
    case "trudoc":
      return <TruDocVisual />;
    case "verifyshield":
      return <VerifyShieldVisual />;
    case "altcred":
      return <AltCredVisual />;
  }
}

/**
 * Project interface illustration with a visible disclosure attached to it,
 * so sample data is never mistaken for real client information.
 */
export function ProjectVisual({
  id,
  note,
}: {
  id: ProjectItem["id"];
  note: string;
}) {
  const borderTone = id === "trudoc" ? "border-ink/20" : "border-rule";

  return (
    <figure>
      <figcaption
        className={`flex items-start gap-2.5 border border-b-0 ${borderTone} bg-paper-recessed px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.12em] text-ink sm:items-center sm:px-5`}
      >
        <span
          aria-hidden="true"
          className="mt-[3px] h-2 w-2 shrink-0 bg-olive sm:mt-0"
        />
        <span>{note}</span>
      </figcaption>
      <Visual id={id} />
    </figure>
  );
}

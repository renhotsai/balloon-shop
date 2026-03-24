"use client";

import { BalloonMaterial } from "@balloon/types";
import { Button } from "@balloon/ui";

const MATERIALS: Array<{ value: BalloonMaterial | "all"; label: string }> = [
  { value: "all",                  label: "All" },
  { value: BalloonMaterial.Latex,  label: "Latex" },
  { value: BalloonMaterial.Foil,   label: "Foil" },
  { value: BalloonMaterial.Chrome, label: "Chrome" },
  { value: BalloonMaterial.Bubble, label: "Bubble" },
];

interface FilterBarProps {
  active: BalloonMaterial | "all";
  onChange: (val: BalloonMaterial | "all") => void;
}

export function FilterBar({ active, onChange }: FilterBarProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {MATERIALS.map((m) => (
        <Button
          key={m.value}
          variant={active === m.value ? "primary" : "secondary"}
          size="sm"
          onClick={() => onChange(m.value)}
        >
          {m.label}
        </Button>
      ))}
    </div>
  );
}

"use client";

import Image from "next/image";
import { MOBILE_OPERATORS, type MobileOperatorId } from "@/lib/payments";

type PaymentOperatorPickerProps = {
  value: MobileOperatorId;
  onChange: (id: MobileOperatorId) => void;
  columns?: 2 | 3;
};

export function PaymentOperatorPicker({
  value,
  onChange,
  columns = 3,
}: PaymentOperatorPickerProps) {
  return (
    <div className={`grid gap-2 ${columns === 3 ? "grid-cols-3" : "grid-cols-2"}`}>
      {MOBILE_OPERATORS.map((operator) => {
        const selected = value === operator.id;
        return (
          <button
            key={operator.id}
            type="button"
            onClick={() => onChange(operator.id)}
            aria-pressed={selected}
            className={`flex flex-col items-center justify-center gap-1.5 rounded-xl border bg-white p-2 transition-all ${
              selected
                ? "ring-2 shadow-sm"
                : "border-ink/15 hover:bg-paper text-ink-soft"
            }`}
            style={
              selected
                ? { borderColor: operator.accent, boxShadow: `0 0 0 2px ${operator.accent}33` }
                : undefined
            }
          >
            <Image
              src={operator.logo}
              alt={operator.label}
              width={140}
              height={42}
              unoptimized
              className="h-8 w-auto max-w-full object-contain sm:h-9"
            />
            <span className="sr-only">{operator.label}</span>
          </button>
        );
      })}
    </div>
  );
}

export function CardBrandLogos({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-1.5 ${className}`}>
      <Image src="/payments/visa.svg" alt="Visa" width={48} height={16} unoptimized className="h-4 w-auto" />
      <Image
        src="/payments/mastercard.svg"
        alt="Mastercard"
        width={36}
        height={24}
        unoptimized
        className="h-5 w-auto"
      />
    </span>
  );
}

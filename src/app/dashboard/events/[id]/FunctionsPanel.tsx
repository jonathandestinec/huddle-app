import { NamedIcon } from "@/components/Icons";
import { ALL_FUNCTION_TYPES, COMING_SOON, getFunctionDefinition } from "@/functions/registry";
import type { Event, EventFunction } from "@/lib/events/service";
import { koboToNairaInput } from "@/lib/money";
import { StoreCard } from "./StoreCard";

export function FunctionsPanel({
  event,
  functions,
  hasBank,
  extras,
}: {
  event: Event;
  functions: EventFunction[];
  hasBank: boolean;
  /** Per-function extra panels (e.g. Extra Content's item manager), keyed by function id. */
  extras?: Record<string, React.ReactNode>;
}) {
  const attached = new Map(functions.map((f) => [f.type, f]));
  return (
    <section>
      <h2 className="heading text-3xl">What do people get?</h2>
      <div className="mt-6 space-y-3">
        {ALL_FUNCTION_TYPES.map((type) => {
          const def = getFunctionDefinition(type);
          const f = attached.get(type);
          return (
            <StoreCard
              key={type}
              eventId={event.id}
              hasBank={hasBank}
              label={def.label}
              description={def.description}
              icon={def.icon}
              initial={{
                id: f?.id,
                type,
                gate: f?.gate ?? "free",
                priceNaira: koboToNairaInput(f?.priceKobo ?? null),
                config: (f?.config as Record<string, unknown>) ?? def.defaultConfig,
                hasCode: !!f?.accessCodeHash,
              }}
              extra={f ? extras?.[f.id] : undefined}
            />
          );
        })}
        <div className="flex flex-wrap items-center gap-2 pt-5">
          <span className="text-sm text-slate">Coming soon</span>
          {COMING_SOON.map((c) => (
            <span key={c.label} title={c.description} className="inline-flex items-center gap-1.5 rounded-full bg-mist px-3 py-1.5 text-sm text-ink/70">
              <NamedIcon name={c.icon} size={14} /> {c.label}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

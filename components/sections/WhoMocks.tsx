"use client";

import { useTranslations } from "next-intl";

/**
 * "Before" screens for the Who-it's-for compare (§3.2).
 * Labels come from `who.mocks.*` (copy v4). Faceless HTML only.
 */

const ROOT =
  "who-mock flex h-full w-full flex-col overflow-hidden text-start leading-tight";

/** Excel-like sheet (trading / restaurants). */
export function SheetMock() {
  const t = useTranslations("who.mocks");
  const cols = t.raw("sheetCols") as string[];
  const grid = { gridTemplateColumns: `2em repeat(${cols.length}, 1fr)` };
  const cell = "truncate border border-stone px-[0.6em] py-[0.45em]";
  const num = `${cell} bg-stone text-center text-slate`;

  const rows: string[][] = [
    ["Cement 50kg", "120", "18.5", "INV-012"],
    ["Rebar 12mm", "—", "check?", "—"],
    ["Paint white", "80", "#REF!", "INV-014"],
    ["Tiles 60×60", "7", "9.5", "unpaid?"],
    ["Cement 50kg", "15", "—", "INV-009"],
    ["copy (2)", "", "300", "INV-012"],
  ];

  return (
    <div
      aria-hidden="true"
      className={`${ROOT} bg-marble text-obsidian`}
      style={{ fontSize: "clamp(10px, 2.3cqw, 16px)" }}
    >
      <div className="flex items-center gap-[0.8em] bg-slate px-[1em] py-[0.6em] text-marble">
        <span className="inline-block size-[0.8em] bg-edge-teal" />
        <span className="truncate font-medium">{t("sheetTitle")}</span>
      </div>
      <div className="grid bg-stone font-medium" style={grid}>
        <span className={num}>#</span>
        {cols.map((c) => (
          <span key={c} className={`${cell} bg-stone`}>
            {c}
          </span>
        ))}
      </div>
      {rows.map((cells, i) => (
        <div key={i} className="grid" style={grid}>
          <span className={num}>{i + 1}</span>
          {cells.map((c, j) => (
            <span
              key={j}
              className={`${cell} ${
                /—|#REF|check|unpaid|copy/i.test(c)
                  ? "bg-stone font-medium text-obsidian"
                  : "bg-marble"
              }`}
            >
              {c}
            </span>
          ))}
        </div>
      ))}
      <div className="grid flex-1 bg-marble" style={grid}>
        {Array.from({ length: cols.length + 1 }, (_, i) => (
          <span key={i} className={i === 0 ? num : `${cell} bg-marble`} />
        ))}
      </div>
    </div>
  );
}

/** WhatsApp-style thread (clinics). */
export function ChatMock() {
  const t = useTranslations("who.mocks");
  const lines = t.raw("chatLines") as string[];
  return (
    <div
      aria-hidden="true"
      className={`${ROOT} bg-obsidian text-marble`}
      style={{ fontSize: "clamp(10px, 2.4cqw, 17px)" }}
    >
      <div className="flex items-center gap-[0.8em] bg-slate px-[1em] py-[0.7em]">
        <span className="inline-block size-[2.2em] bg-stone" />
        <p className="m-0 truncate font-medium">{t("chatTitle")}</p>
      </div>
      <div className="flex flex-1 flex-col justify-end gap-[0.6em] p-[1em]">
        {lines.map((line, i) => {
          const out = i % 2 === 1;
          return (
            <div
              key={line}
              className={`max-w-[68%] px-[0.9em] py-[0.55em] text-obsidian ${
                out ? "self-end bg-edge-teal" : "self-start bg-stone"
              }`}
            >
              <p className="m-0">{line}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/** Messy lead sheet (real estate / services). */
export function LeadsMock() {
  const t = useTranslations("who.mocks");
  const cols = t.raw("leadsCols") as string[];
  const grid = { gridTemplateColumns: `repeat(${cols.length}, 1fr)` };
  const cell = "truncate border-b border-stone px-[0.7em] py-[0.55em]";
  const rows = [
    ["Sara A.", "WhatsApp", "—"],
    ["Omar K.", "Excel", "?"],
    ["Sara A.", "Call", "dup"],
    ["Noura M.", "WhatsApp", "—"],
    ["—", "Excel", "?"],
  ];

  return (
    <div
      aria-hidden="true"
      className={`${ROOT} relative bg-marble text-obsidian`}
      style={{ fontSize: "clamp(10px, 2.3cqw, 16px)" }}
    >
      <div className="bg-slate px-[1em] py-[0.6em] font-medium text-marble">
        {t("leadsTitle")}
      </div>
      <div className="grid bg-stone font-medium" style={grid}>
        {cols.map((c) => (
          <span key={c} className={cell}>
            {c}
          </span>
        ))}
      </div>
      {rows.map((r, i) => (
        <div
          key={i}
          className={`grid ${i % 2 ? "bg-marble" : "bg-[color-mix(in_srgb,var(--stone)_35%,var(--marble))]"} ${
            r[2] === "dup" ? "line-through decoration-slate" : ""
          }`}
          style={grid}
        >
          {r.map((c, j) => (
            <span key={j} className={cell}>
              {c}
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}

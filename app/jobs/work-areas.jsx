"use client";

import { useState } from "react";
import { ArrowDown, Boxes, Factory, Handshake, Plus, Search, ShieldCheck, X } from "lucide-react";

const areas = [
  { title: "Electrode production", team: "Manufacturing", icon: Factory,
    skills: ["Machine operation", "Mixing", "Coating"],
    description: "Production work takes steel wire through cutting, coating and drying. Operators prepare materials, monitor equipment and keep batches consistent." },
  { title: "Quality control", team: "Manufacturing", icon: ShieldCheck,
    skills: ["Inspection", "Testing", "Record keeping"],
    description: "Quality checks help catch uneven coatings and other defects before packing. This work involves inspecting samples and recording batch results." },
  { title: "Packaging and dispatch", team: "Operations", icon: Boxes,
    skills: ["Packing", "Inventory", "Logistics"],
    description: "Teams count and label packs, track warehouse stock and check orders before they leave for delivery." },
  { title: "Sales and customer support", team: "Commercial", icon: Handshake,
    skills: ["Sales", "Quotations", "Customer service"],
    description: "This work involves helping welders and contractors choose electrode grades, preparing quotes and following up on orders." },
];

export default function WorkAreas() {
  const [query, setQuery] = useState("");
  const [team, setTeam] = useState("All");
  const matches = areas.filter(area =>
    (team === "All" || area.team === team) &&
    query.toLowerCase().trim().split(/\s+/).every(word =>
      [area.title, area.team, ...area.skills, area.description].join(" ").toLowerCase().includes(word)
    )
  );

  return (
    <section aria-labelledby="areas-title">
      <label className="flex items-center gap-3 rounded-2xl border border-black/10 bg-white px-4 shadow-sm focus-within:ring-2 focus-within:ring-orange-500 sm:px-6">
        <Search className="shrink-0 text-slate-500" size={21} aria-hidden="true" />
        <input type="search" aria-label="Search work areas by skill or team" placeholder="Search by skill or team"
          value={query} onChange={event => setQuery(event.target.value)}
          className="h-14 min-w-0 flex-1 bg-transparent text-base outline-none focus-visible:outline-none sm:h-16" />
      </label>
      <div className="mt-7 grid items-start gap-7 lg:grid-cols-[265px_1fr] lg:gap-9">
        <aside className="lg:sticky lg:top-28">
          <div className="lg:rounded-2xl lg:border lg:border-black/10 lg:bg-white lg:p-5">
            <h3 className="mb-4 hidden font-bold lg:block">Filter by team</h3>
            <div role="group" aria-label="Filter by team" className="flex flex-wrap gap-2 lg:flex-col">
              {["All", ...new Set(areas.map(area => area.team))].map(name => (
                <button type="button" key={name} aria-pressed={team === name} onClick={() => setTeam(name)}
                  className="flex min-h-11 cursor-pointer items-center justify-between gap-2 rounded-xl border border-black/10 bg-white px-3 text-sm font-medium hover:border-orange-400 aria-pressed:border-[#102a4a] aria-pressed:bg-[#102a4a] aria-pressed:text-white lg:border-transparent">
                  {name === "All" ? "All teams" : name}
                  <span className="hidden tabular-nums opacity-80 lg:inline">{areas.filter(a => name === "All" || a.team === name).length}</span>
                </button>
              ))}
            </div>
          </div>
          <a href="#apply" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold hover:underline lg:ml-3">
            How to apply <ArrowDown size={16} aria-hidden="true" />
          </a>
        </aside>
        <div>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 id="areas-title" className="text-3xl font-bold">Explore our work</h2>
            <span aria-live="polite" className="text-sm text-slate-600">{matches.length} work {matches.length === 1 ? "area" : "areas"}</span>
          </div>
          <p className="mb-5 mt-2 text-sm leading-6 text-slate-600">These are examples of work at Power Electrode Ltd. Check LinkedIn for open positions.</p>
          {(query || team !== "All") && (
            <button type="button" onClick={() => { setQuery(""); setTeam("All"); }}
              className="mb-4 inline-flex cursor-pointer items-center gap-2 text-sm font-semibold hover:underline">
              <X size={16} aria-hidden="true" /> Clear filters
            </button>
          )}
          <div className="space-y-4">
            {matches.map(({ title, team, skills, description, icon: Icon }) => (
              <details key={title} className="group rounded-2xl border border-black/10 bg-white transition-colors hover:border-orange-300 open:border-orange-400">
                <summary className="flex cursor-pointer list-none items-start gap-3 rounded-2xl p-5 sm:gap-5 sm:p-7 [&::-webkit-details-marker]:hidden">
                  <span className="hidden rounded-xl bg-orange-50 p-3 text-orange-700 sm:block"><Icon aria-hidden="true" /></span>
                  <span className="flex-1">
                    <span className="text-xs font-semibold text-orange-700">{team}</span>
                    <span className="mt-1 block text-xl font-semibold tracking-tight sm:text-2xl">{title}</span>
                    <span className="mt-4 flex flex-wrap gap-2">
                      {skills.map(skill => <span className="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-700" key={skill}>{skill}</span>)}
                    </span>
                  </span>
                  <span className="rounded-full border border-slate-200 p-2 transition-transform group-open:rotate-45 group-open:bg-[#102a4a] group-open:text-white">
                    <Plus size={19} aria-hidden="true" />
                  </span>
                </summary>
                <p className="px-5 pb-6 leading-7 text-slate-600 sm:pl-24 sm:pr-12">{description}</p>
              </details>
            ))}
            {!matches.length && <p className="rounded-2xl bg-white p-7">No work areas match. Try another skill or clear your filters.</p>}
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import { useState } from "react";
import { Code, Compass, Route, Users } from "lucide-react";
import { serviceGroups } from "@/content/services";
import { Button } from "./ui";

const looks = [
  { icon: Compass, box: "bg-navy text-white", soft: "text-pale", button: "light" },
  { icon: Users, box: "bg-blue text-white", soft: "text-white", button: "light" },
  { icon: Code, box: "bg-[#0d3f97] text-white", soft: "text-pale", button: "light" },
  { icon: Route, box: "bg-sky text-navy", soft: "text-ink", button: "primary" },
] as const;

/** Interactive service cards: choosing one opens it and folds the others. */
export function ServicePanels() {
  const [open, setOpen] = useState(0);
  return (
    <div className="panels">
      {serviceGroups.map((g, i) => {
        const { icon: Icon, box, soft, button } = looks[i];
        const on = open === i;
        return (
          <article key={g.slug} data-open={on} className={`panel rounded-lg ${box}`}>
            <h3>
              <button type="button" aria-expanded={on} aria-controls={`panel-${g.slug}`} onClick={() => setOpen(i)}
                className={`flex w-full items-center gap-4 p-6 text-left text-sub outline-offset-[-6px] xl:flex-col xl:items-start xl:gap-8 xl:p-7 ${on ? "" : "xl:absolute xl:inset-0 xl:justify-start hover:bg-white/8"}`}>
                <Icon aria-hidden="true" className="size-8 shrink-0" strokeWidth={1.5} />
                <span className="xl:max-w-[16rem]">{g.title}</span>
              </button>
            </h3>
            <div className="panel-body" id={`panel-${g.slug}`}>
              <div>
                <div className="px-6 pb-7 xl:px-7 xl:pb-7">
                  <p className={`max-w-md text-lead ${soft}`}>{g.short}</p>
                  <ul className={`mt-5 grid gap-x-6 gap-y-1.5 text-[0.9688rem] sm:grid-cols-2 ${soft}`}>
                    {g.services.map((s) => <li key={s.slug} className="border-t border-current/25 pt-2">{s.title}</li>)}
                  </ul>
                  <Button href={`/services#${g.slug}`} look={button} className="mt-7">See {g.title}</Button>
                </div>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}

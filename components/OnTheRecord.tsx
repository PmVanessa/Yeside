"use client";

import { useState } from "react";

type CategoryId = "KEYNOTE" | "APPOINTMENT" | "FEATURE" | "DELEGATION" | "RECOGNITION";

interface RecordItem {
  year: string;
  org: string;
  label: string;
  type: CategoryId;
  actionLabel: string;
  url: string;
}

interface RecordGroup {
  id: CategoryId;
  title: string;
  subtitle: string;
  items: RecordItem[];
}

// Grouped cleanly by type (all Keynotes together, all Appointments together,
// Features, Delegations, Recognition) with uniform middle-ground editorial scale.
const recordGroups: RecordGroup[] = [
  {
    id: "KEYNOTE",
    title: "Keynotes",
    subtitle: "Global conferences, summits, and industry stages.",
    items: [
      {
        year: "2025",
        org: "IAA",
        label: "Presidential Town Hall · Marrakesh",
        type: "KEYNOTE",
        actionLabel: "Watch",
        url: "https://www.youtube.com/watch?v=RSM9itlKxC4",
      },
      {
        year: "2025",
        org: "IFOA",
        label: "Cultivating Careers Evening",
        type: "KEYNOTE",
        actionLabel: "View",
        url: "https://actuaries.org.uk/events/cultivating-careers-evening-insights-connection-celebration/",
      },
      {
        year: "2024",
        org: "IBW WOMEN IN INSURANCE",
        label: "Summit · London",
        type: "KEYNOTE",
        actionLabel: "View",
        url: "https://uk.ibwomenininsurance.com/agenda/speakers/3358904",
      },
    ],
  },
  {
    id: "APPOINTMENT",
    title: "Appointments",
    subtitle: "Institutional leadership and international accreditation milestones.",
    items: [
      {
        year: "2024",
        org: "IFOA",
        label: "University of Lagos — IFoA Accreditation",
        type: "APPOINTMENT",
        actionLabel: "Read",
        url: "https://actuaries.org.uk/news-and-media-releases/news-articles/2024/jan/08-jan-24-university-of-lagos-achieves-ifoa-accreditation/",
      },
      {
        year: "2022",
        org: "IAA",
        label: "African Subcommittee — Vice Chair Appointment",
        type: "APPOINTMENT",
        actionLabel: "Read",
        url: "https://actuaries.org.ng/nas-president-yeside-kazeem-appointed-vice-chair-of-african-sub-committee-iaa/",
      },
    ],
  },
  {
    id: "FEATURE",
    title: "Features",
    subtitle: "Published interviews and international development coverage.",
    items: [
      {
        year: "2026",
        org: "UNDP",
        label: "Building Actuarial Capacity in Nigeria",
        type: "FEATURE",
        actionLabel: "Read",
        url: "https://irff.undp.org/blog/building-actuarial-capacity-nigeria-qa-yeside-kazeem",
      },
    ],
  },
  {
    id: "DELEGATION",
    title: "Delegations",
    subtitle: "International policy and climate representation.",
    items: [
      {
        year: "2025",
        org: "IAA · COP30",
        label: "Delegation · Belém",
        type: "DELEGATION",
        actionLabel: "Read",
        url: "https://actuaries.org/news-post/news-brief-november-19-2025/",
      },
    ],
  },
  {
    id: "RECOGNITION",
    title: "Recognition",
    subtitle: "Honours and industry distinction.",
    items: [
      {
        year: "2025",
        org: "ACTUVIEW",
        label: "Speaker of the Month · January",
        type: "RECOGNITION",
        actionLabel: "View",
        url: "https://actuview.com/news/7656",
      },
    ],
  },
];

const totalCount = recordGroups.reduce((acc, g) => acc + g.items.length, 0);

export function OnTheRecord() {
  const [selected, setSelected] = useState<"ALL" | CategoryId>("ALL");

  const visibleGroups =
    selected === "ALL"
      ? recordGroups
      : recordGroups.filter((g) => g.id === selected);

  return (
    <section
      id="on-the-record"
      style={{
        background: "#F8F7F5",
        paddingTop: "clamp(64px, 10vh, 112px)",
        paddingBottom: "clamp(72px, 11vh, 124px)",
      }}
    >
      <div className="px-6 md:px-16">
        {/* Section header */}
        <div
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-8"
          style={{ marginBottom: "clamp(36px, 5vh, 56px)" }}
        >
          <div>
            <div
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "var(--text-label)",
                color: "#1B3A6B",
                letterSpacing: "var(--tracking-wide)",
                marginBottom: "16px",
              }}
            >
              ON THE RECORD
            </div>
            <h2
              style={{
                fontFamily: "var(--font-cormorant)",
                fontSize: "var(--text-head)",
                fontWeight: 600,
                color: "#0A0A0A",
                lineHeight: 1.05,
                letterSpacing: "var(--tracking-tight)",
                marginBottom: "14px",
              }}
            >
              Keynotes, appointments &amp; coverage.
            </h2>
            <p
              style={{
                fontFamily: "var(--font-dm)",
                fontSize: "var(--text-body)",
                color: "rgba(10,10,10,0.68)",
                maxWidth: "540px",
                lineHeight: "var(--leading-normal)",
              }}
            >
              Grouped by category for quick scanning. Select any entry to open the published article, video, or event page.
            </p>
          </div>

          {/* Intuitive category filter pills */}
          <div
            role="tablist"
            aria-label="Filter public record by category"
            className="flex flex-wrap gap-2"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selected === "ALL"}
              onClick={() => setSelected("ALL")}
              className={`otr-filter-btn${selected === "ALL" ? " is-active" : ""}`}
            >
              All ({totalCount})
            </button>
            {recordGroups.map((group) => (
              <button
                key={group.id}
                type="button"
                role="tab"
                aria-selected={selected === group.id}
                onClick={() => setSelected(group.id)}
                className={`otr-filter-btn${selected === group.id ? " is-active" : ""}`}
              >
                {group.title} ({group.items.length})
              </button>
            ))}
          </div>
        </div>

        {/* Grouped achievement sections — unified middle-ground card scale */}
        <div className="flex flex-col" style={{ gap: "clamp(40px, 6vh, 64px)" }}>
          {visibleGroups.map((group) => (
            <div key={group.id}>
              {/* Category heading bar */}
              <div
                className="flex flex-wrap items-baseline justify-between gap-4 pb-4 mb-6"
                style={{ borderBottom: "1px solid rgba(10,10,10,0.14)" }}
              >
                <div className="flex items-baseline gap-4">
                  <h3
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: "var(--text-label)",
                      fontWeight: 500,
                      color: "#1B3A6B",
                      letterSpacing: "var(--tracking-wide)",
                      textTransform: "uppercase",
                      margin: 0,
                    }}
                  >
                    {group.title}
                  </h3>
                  <span
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: "11px",
                      color: "rgba(10,10,10,0.48)",
                      letterSpacing: "0.1em",
                    }}
                  >
                    {String(group.items.length).padStart(2, "0")}
                  </span>
                </div>
                <p
                  style={{
                    fontFamily: "var(--font-dm)",
                    fontSize: "14px",
                    color: "rgba(10,10,10,0.58)",
                    margin: 0,
                  }}
                >
                  {group.subtitle}
                </p>
              </div>

              {/* Uniform balanced card grid (middle ground between old oversized top 3 and small rows) */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {group.items.map((item) => (
                  <a
                    key={`${item.org}-${item.label}`}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="otr-card"
                  >
                    <div>
                      <div
                        className="flex items-center justify-between gap-3"
                        style={{ marginBottom: "14px" }}
                      >
                        <span
                          style={{
                            fontFamily: "var(--font-mono)",
                            fontSize: "11px",
                            fontWeight: 500,
                            color: "#B5892B",
                            letterSpacing: "0.14em",
                            textTransform: "uppercase",
                          }}
                        >
                          {item.org}
                        </span>
                        <span
                          style={{
                            fontFamily: "var(--font-mono)",
                            fontSize: "11px",
                            color: "rgba(10,10,10,0.52)",
                            letterSpacing: "0.12em",
                          }}
                        >
                          {item.year}
                        </span>
                      </div>

                      <div
                        className="otr-card-title"
                        style={{
                          fontFamily: "var(--font-cormorant)",
                          fontSize: "clamp(24px, 2.2vw, 32px)",
                          fontWeight: 600,
                          color: "#0A0A0A",
                          lineHeight: 1.18,
                          letterSpacing: "-0.015em",
                          transition: "color 0.2s ease",
                        }}
                      >
                        {item.label}
                      </div>
                    </div>

                    <div
                      className="flex items-center justify-between gap-3 pt-4"
                      style={{ borderTop: "1px solid rgba(10,10,10,0.07)" }}
                    >
                      <span
                        style={{
                          fontFamily: "var(--font-mono)",
                          fontSize: "11px",
                          color: "rgba(10,10,10,0.50)",
                          letterSpacing: "0.14em",
                          textTransform: "uppercase",
                        }}
                      >
                        {group.title.replace(/s$/, "")}
                      </span>

                      <span className="otr-card-action">
                        {item.actionLabel}
                        <span className="otr-card-arrow" aria-hidden="true">↗</span>
                      </span>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

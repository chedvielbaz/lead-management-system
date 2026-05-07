"use client"

import { useEffect, useState } from "react"
import { Users } from "lucide-react"
import { AddLeadDialog } from "@/components/add-lead-dialog"
import { LeadTable } from "@/components/lead-table"
import type { Lead } from "@/types/lead"

type Language = "en" | "he"

const TRANSLATIONS: Record<
  Language,
  {
    appSubtitle: string
    pageTitle: string
    pageDescription: string
    stats: {
      totalLeads: string
      newThisWeek: string
      contacted: string
      converted: string
    }
    table: {
      title: string
      contactsTotal: (count: number) => string
      noLeads: string
      headers: {
        name: string
        email: string
        phone: string
        added: string
        action: string
      }
      archive: string
      archiveAriaLabel: (name: string) => string
    }
    addLeadDialog: {
      trigger: string
      title: string
      description: string
      nameLabel: string
      namePlaceholder: string
      emailLabel: string
      emailPlaceholder: string
      phoneLabel: string
      phonePlaceholder: string
      cancel: string
      save: string
      errors: {
        nameRequired: string
        emailRequired: string
        emailInvalid: string
        phoneRequired: string
        phoneDigitsOnly: string
      }
      successTitle: string
      successDescription: string
    }
    languageToggle: {
      en: string
      he: string
    }
  }
> = {
  en: {
    appSubtitle: "CRM Dashboard",
    pageTitle: "Lead Management",
    pageDescription: "View, track, and manage all your sales leads in one place.",
    stats: {
      totalLeads: "Total Leads",
      newThisWeek: "New This Week",
      contacted: "Contacted",
      converted: "Converted",
    },
    table: {
      title: "All Leads",
      contactsTotal: (count: number) => `${count} ${count === 1 ? "contact" : "contacts"} total`,
      noLeads: "No leads yet. Add your first lead to get started.",
      headers: {
        name: "Name",
        email: "Email",
        phone: "Phone",
        added: "Added",
        action: "Action",
      },
      archive: "Archive",
      archiveAriaLabel: (name: string) => `Archive ${name}`,
    },
    addLeadDialog: {
      trigger: "Add Manual Lead",
      title: "Add a New Lead",
      description: "Manually enter contact details to create a new lead.",
      nameLabel: "Full Name",
      namePlaceholder: "Jane Smith",
      emailLabel: "Email Address",
      emailPlaceholder: "jane@example.com",
      phoneLabel: "Phone Number",
      phonePlaceholder: "0551234567",
      cancel: "Cancel",
      save: "Save",
      errors: {
        nameRequired: "Name is required.",
        emailRequired: "Email is required.",
        emailInvalid: "Enter a valid email.",
        phoneRequired: "Phone is required.",
        phoneDigitsOnly: "Phone must contain digits only.",
      },
      successTitle: "Lead created",
      successDescription: "The lead was created and sent to the webhook payload.",
    },
    languageToggle: {
      en: "EN",
      he: "HE",
    },
  },
  he: {
    appSubtitle: "מערכת ניהול לקוחות",
    pageTitle: "ניהול לידים",
    pageDescription: "צפייה, מעקב וניהול של כל הלידים שלכם במקום אחד.",
    stats: {
      totalLeads: "סך כל הלידים",
      newThisWeek: "חדשים השבוע",
      contacted: "יצרו קשר",
      converted: "הומרו",
    },
    table: {
      title: "כל הלידים",
      contactsTotal: (count: number) => `${count} איש קשר בסך הכול`,
      noLeads: "אין עדיין לידים. הוסיפו ליד ראשון כדי להתחיל.",
      headers: {
        name: "שם",
        email: "אימייל",
        phone: "טלפון",
        added: "נוסף בתאריך",
        action: "פעולה",
      },
      archive: "ארכיון",
      archiveAriaLabel: (name: string) => `העברה לארכיון עבור ${name}`,
    },
    addLeadDialog: {
      trigger: "הוספת ליד ידני",
      title: "הוספת ליד חדש",
      description: "הזינו ידנית את פרטי איש הקשר כדי ליצור ליד חדש.",
      nameLabel: "שם מלא",
      namePlaceholder: "יעל כהן",
      emailLabel: "כתובת אימייל",
      emailPlaceholder: "yael@example.com",
      phoneLabel: "מספר טלפון",
      phonePlaceholder: "0551234567",
      cancel: "ביטול",
      save: "שמירה",
      errors: {
        nameRequired: "יש להזין שם.",
        emailRequired: "יש להזין אימייל.",
        emailInvalid: "נא להזין כתובת אימייל תקינה.",
        phoneRequired: "יש להזין מספר טלפון.",
        phoneDigitsOnly: "מספר הטלפון יכול להכיל ספרות בלבד.",
      },
      successTitle: "הליד נוצר בהצלחה",
      successDescription: "הליד נוצר ואובייקט נקי נשלח ל־Webhook (בלוג).",
    },
    languageToggle: {
      en: "אנגלית",
      he: "עברית",
    },
  },
}

export default function LeadManagementPage() {
  const [leads, setLeads] = useState<Lead[]>([])
  const [language, setLanguage] = useState<Language>("en")
  const t = TRANSLATIONS[language]

  useEffect(() => {
    async function loadLeads() {
      try {
        const res = await fetch("https://jsonplaceholder.typicode.com/users?_limit=10")
        const data: Array<{ id: number; name: string; email: string; phone: string }> = await res.json()
        const mapped: Lead[] = data.map((user) => ({
          id: String(user.id),
          name: user.name,
          email: user.email,
          phone: user.phone,
          createdAt: new Date().toLocaleDateString(language === "he" ? "he-IL" : "en-US", {
            month: "short",
            day: "numeric",
            year: "numeric",
          }),
        }))
        setLeads(mapped)
      } catch (error) {
        console.error("Failed to load leads", error)
      }
    }

    loadLeads()
    // We intentionally do not re-run when language changes to avoid refetching.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  function handleAddLead(lead: Lead) {
    setLeads((prev) => [lead, ...prev])
  }

  function handleArchiveLead(id: string) {
    setLeads((prev) => prev.filter((l) => l.id !== id))
  }

  const totalLeads = leads.length

  return (
    <div
      className="min-h-screen bg-background font-sans"
      dir={language === "he" ? "rtl" : "ltr"}
      lang={language === "he" ? "he" : "en"}
    >
      {/* Top Nav */}
      <header className="border-b border-border bg-card">
        <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="h-7 w-7 rounded-md bg-primary flex items-center justify-center">
              <Users className="h-4 w-4 text-primary-foreground" />
            </div>
            <span className="font-semibold text-foreground text-sm tracking-tight">LeadFlow</span>
            <span className="text-border text-lg leading-none mx-1">|</span>
            <span className="text-xs text-muted-foreground">{t.appSubtitle}</span>
          </div>

          {/* Language toggle */}
          <div className="flex items-center gap-1 text-xs font-medium">
            <button
              type="button"
              onClick={() => setLanguage("en")}
              className={`px-2 py-1 rounded-md border text-xs ${
                language === "en"
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-card text-muted-foreground border-border"
              }`}
            >
              {t.languageToggle.en}
            </button>
            <button
              type="button"
              onClick={() => setLanguage("he")}
              className={`px-2 py-1 rounded-md border text-xs ${
                language === "he"
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-card text-muted-foreground border-border"
              }`}
            >
              {t.languageToggle.he}
            </button>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="max-w-6xl mx-auto px-6 py-10">
        {/* Page heading row */}
        <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-foreground tracking-tight text-balance">
              {t.pageTitle}
            </h1>
            <p className="text-sm text-muted-foreground mt-1 leading-relaxed">{t.pageDescription}</p>
          </div>
          <AddLeadDialog onAdd={handleAddLead} labels={t.addLeadDialog} />
        </div>

        {/* Stats strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
          {[
            { label: t.stats.totalLeads, value: totalLeads, highlight: true },
            { label: t.stats.newThisWeek, value: 3 },
            { label: t.stats.contacted, value: 12 },
            { label: t.stats.converted, value: 2 },
          ].map((stat) => (
            <div
              key={stat.label}
              className={`rounded-lg border border-border px-5 py-4 ${
                stat.highlight ? "bg-primary text-primary-foreground" : "bg-card text-foreground"
              }`}
            >
              <p
                className={`text-2xl font-bold ${
                  stat.highlight ? "text-primary-foreground" : "text-foreground"
                }`}
              >
                {stat.value}
              </p>
              <p
                className={`text-xs mt-0.5 ${
                  stat.highlight ? "text-primary-foreground/70" : "text-muted-foreground"
                }`}
              >
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        {/* Table card */}
        <div className="bg-card rounded-xl border border-border shadow-sm">
          <div className="flex items-center justify-between px-6 py-4 border-b border-border">
            <div>
              <h2 className="text-sm font-semibold text-foreground">{t.table.title}</h2>
              <p className="text-xs text-muted-foreground mt-0.5">{t.table.contactsTotal(totalLeads)}</p>
            </div>
          </div>
          <LeadTable leads={leads} onArchive={handleArchiveLead} labels={t.table} />
        </div>
      </main>
    </div>
  )
}

"use client"

import { Archive, Mail, Phone, User } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { Lead } from "@/types/lead"

interface LeadTableLabels {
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

interface LeadTableProps {
  leads: Lead[]
  onArchive: (id: string) => void
  labels: LeadTableLabels
}

export function LeadTable({ leads, onArchive, labels }: LeadTableProps) {
  if (leads.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-24 gap-3 text-muted-foreground font-sans">
        <User className="h-10 w-10 opacity-30" />
        <p className="text-sm">{labels.noLeads}</p>
      </div>
    )
  }

  return (
    <div className="overflow-x-auto rounded-lg border border-border">
      <table className="w-full text-sm font-sans">
        <thead>
          <tr className="bg-muted/60 border-b border-border">
            <th className="text-left px-5 py-3.5 font-semibold text-muted-foreground tracking-wide uppercase text-xs">
              {labels.headers.name}
            </th>
            <th className="text-left px-5 py-3.5 font-semibold text-muted-foreground tracking-wide uppercase text-xs">
              {labels.headers.email}
            </th>
            <th className="text-left px-5 py-3.5 font-semibold text-muted-foreground tracking-wide uppercase text-xs">
              {labels.headers.phone}
            </th>
            <th className="text-left px-5 py-3.5 font-semibold text-muted-foreground tracking-wide uppercase text-xs">
              {labels.headers.added}
            </th>
            <th className="text-right px-5 py-3.5 font-semibold text-muted-foreground tracking-wide uppercase text-xs">
              {labels.headers.action}
            </th>
          </tr>
        </thead>
        <tbody>
          {leads.map((lead, index) => (
            <tr
              key={lead.id}
              className={`border-b border-border last:border-b-0 hover:bg-muted/30 transition-colors ${
                index % 2 === 0 ? "bg-card" : "bg-background"
              }`}
            >
              <td className="px-5 py-4">
                <div className="flex items-center gap-3">
                  <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <span className="text-xs font-semibold text-primary">
                      {lead.name.charAt(0).toUpperCase()}
                    </span>
                  </div>
                  <span className="font-medium text-foreground">{lead.name}</span>
                </div>
              </td>
              <td className="px-5 py-4">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Mail className="h-3.5 w-3.5 shrink-0" />
                  <a
                    href={`mailto:${lead.email}`}
                    className="hover:text-primary transition-colors"
                  >
                    {lead.email}
                  </a>
                </div>
              </td>
              <td className="px-5 py-4">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Phone className="h-3.5 w-3.5 shrink-0" />
                  <span>{lead.phone}</span>
                </div>
              </td>
              <td className="px-5 py-4 text-muted-foreground text-xs">
                {lead.createdAt}
              </td>
              <td className="px-5 py-4 text-right">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => onArchive(lead.id)}
                  className="gap-1.5 text-destructive border-destructive/50 hover:bg-destructive/5 hover:border-destructive hover:text-destructive transition-colors"
                  aria-label={labels.archiveAriaLabel(lead.name)}
                >
                  <Archive className="h-3.5 w-3.5" />
                  {labels.archive}
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

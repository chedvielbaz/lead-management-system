"use client"

import { useState } from "react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Plus } from "lucide-react"
import type { Lead } from "@/types/lead"
import type { TRANSLATIONS } from "@/app/page" // for type inference (will be adjusted if needed)
import { useToast } from "@/components/ui/use-toast"

type AddLeadLabels = (typeof TRANSLATIONS)[keyof typeof TRANSLATIONS]["addLeadDialog"]

interface AddLeadDialogProps {
  onAdd: (lead: Lead) => void
  labels: AddLeadLabels
}

export function AddLeadDialog({ onAdd, labels }: AddLeadDialogProps) {
  const [open, setOpen] = useState(false)
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [phone, setPhone] = useState("")
  const [errors, setErrors] = useState<{ name?: string; email?: string; phone?: string }>({})
  const { toast } = useToast()

  function validate() {
    const next: typeof errors = {}
    if (!name.trim()) next.name = labels.errors.nameRequired
    if (!email.trim()) next.email = labels.errors.emailRequired
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = labels.errors.emailInvalid
    if (!phone.trim()) next.phone = labels.errors.phoneRequired
    else if (!/^\d+$/.test(phone.trim())) next.phone = labels.errors.phoneDigitsOnly
    setErrors(next)
    return Object.keys(next).length === 0
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!validate()) return
    const cleanLead: Lead = {
      id: crypto.randomUUID(),
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      createdAt: new Date().toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      }),
    }

    onAdd(cleanLead)

    const webhookPayload = {
      name: cleanLead.name,
      email: cleanLead.email,
      phone: cleanLead.phone,
      timestamp: new Date().toISOString(),
    }

    // This represents the payload ready to be sent to a webhook
    console.log("Webhook payload:", webhookPayload)

    toast({
      title: labels.successTitle,
      description: labels.successDescription,
    })
    setName("")
    setEmail("")
    setPhone("")
    setErrors({})
    setOpen(false)
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="gap-2 font-sans">
          <Plus className="h-4 w-4" />
          {labels.trigger}
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md font-sans">
        <DialogHeader>
          <DialogTitle className="text-lg font-semibold text-foreground">{labels.title}</DialogTitle>
          <DialogDescription className="text-muted-foreground">{labels.description}</DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} noValidate>
          <div className="flex flex-col gap-5 py-4">
            {/* Name */}
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="name" className="text-sm font-medium text-foreground">
                {labels.nameLabel}
              </Label>
              <Input
                id="name"
                placeholder={labels.namePlaceholder}
                value={name}
                onChange={(e) => setName(e.target.value)}
                aria-invalid={!!errors.name}
                className="h-9"
              />
              {errors.name && <p className="text-xs text-destructive">{errors.name}</p>}
            </div>

            {/* Email */}
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="email" className="text-sm font-medium text-foreground">
                {labels.emailLabel}
              </Label>
              <Input
                id="email"
                type="email"
                placeholder={labels.emailPlaceholder}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                aria-invalid={!!errors.email}
                className="h-9"
              />
              {errors.email && <p className="text-xs text-destructive">{errors.email}</p>}
            </div>

            {/* Phone */}
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="phone" className="text-sm font-medium text-foreground">
                {labels.phoneLabel}
              </Label>
              <Input
                id="phone"
                type="tel"
                placeholder={labels.phonePlaceholder}
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                aria-invalid={!!errors.phone}
                className="h-9"
              />
              {errors.phone && <p className="text-xs text-destructive">{errors.phone}</p>}
            </div>
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>
              {labels.cancel}
            </Button>
            <Button type="submit">{labels.save}</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}

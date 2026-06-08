"use client"

import type React from "react"
import { useState } from "react"

export function ContactForm() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [phone, setPhone] = useState("")
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)
    try {
      await fetch("https://formspree.io/f/xjgdwdvl", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, phone }),
      })
      setSubmitted(true)
    } catch {
      alert("Hubo un error. Por favor inténtalo de nuevo.")
    } finally {
      setLoading(false)
    }
  }

  if (submitted) {
    return (
      <section className="border-t border-border/60 bg-[#1a0a00] text-white">
        <div className="mx-auto flex w-full max-w-lg flex-col items-center gap-8 px-5 py-24 text-center">
          <div className="flex h-20 w-20 items-center justify-center rounded-full border-2 border-[#C87544]">
            <svg className="h-10 w-10 text-[#C87544]" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
            </svg>
          </div>
          <div>
            <p className="mb-1 text-xs font-medium uppercase tracking-widest text-[#C87544]">Fogón Club</p>
            <h2 className="font-serif text-4xl font-semibold">
              Bienvenido al <em className="text-[#C87544]">club</em>.
            </h2>
          </div>
          <p className="text-white/70">
            Has reservado tu plaza para la fase piloto. Estamos seleccionando a los primeros miembros con mucho cuidado.
          </p>
          <div className="flex w-full flex-col gap-4">
            <div className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/5 p-5 text-left">
              <span className="text-2xl">✉️</span>
              <div>
                <p className="font-medium">Revisa tu email</p>
                <p className="text-sm text-white/60">Te contactamos en menos de 24h para confirmar tu plaza.</p>
              </div>
            </div>
            <div className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/5 p-5 text-left">
              <span className="text-2xl">📞</span>
              <div>
                <p className="font-medium">Te llamaremos</p>
                <p className="text-sm text-white/60">En los próximos 2-3 días contactaremos contigo para confirmar los detalles.</p>
              </div>
            </div>
            <div className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/5 p-5 text-left">
              <span className="text-2xl">📅</span>
              <div>
                <p className="font-medium">Miércoles, menú nuevo</p>
                <p className="text-sm text-white/60">Cuando empiece tu semana con nosotros, recibirás el menú cada miércoles por la mañana.</p>
              </div>
            </div>
          </div>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="mt-2 inline-flex h-12 items-center justify-center rounded-full bg-[#C87544] px-8 text-sm font-medium text-white transition-colors hover:bg-[#b5693d]"
          >
            Volver al inicio
          </button>
        </div>
      </section>
    )
  }

  return (
    <section id="reserva" className="border-t border-border/60 bg-primary text-primary-foreground">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-5 py-16 md:grid-cols-2 md:py-24">
        <div className="flex flex-col items-start gap-5">
          <span className="text-xs font-medium uppercase tracking-[0.12em] text-accent">
            Plazas limitadas · Fase piloto
          </span>
          <h2 className="text-balance font-serif text-3xl font-semibold leading-tight tracking-tight md:text-5xl">
            Únete a los primeros miembros de Fogón Club.
          </h2>
          <p className="max-w-md text-pretty text-base leading-relaxed text-primary-foreground/70">
            Las plazas iniciales son limitadas. Estamos seleccionando a los primeros miembros para nuestra fase piloto en Las Palmas de Gran Canaria.
          </p>
        </div>
        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-4 rounded-3xl border border-primary-foreground/15 bg-background p-7 text-foreground md:p-8"
        >
          <div className="flex flex-col gap-1.5">
            <label htmlFor="name" className="text-sm font-medium">Nombre</label>
            <input id="name" type="text" required value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" className="h-12 rounded-xl border border-input bg-card px-4 text-base outline-none transition-colors focus:border-accent focus:ring-2 focus:ring-accent/30" />
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor="email" className="text-sm font-medium">Email</label>
            <input id="email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" className="h-12 rounded-xl border border-input bg-card px-4 text-base outline-none transition-colors focus:border-accent focus:ring-2 focus:ring-accent/30" />
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor="phone" className="text-sm font-medium">Teléfono</label>
            <input id="phone" type="tel" required value={phone} onChange={(e) => setPhone(e.target.value)} autoComplete="tel" className="h-12 rounded-xl border border-input bg-card px-4 text-base outline-none transition-colors focus:border-accent focus:ring-2 focus:ring-accent/30" />
          </div>
          <button type="submit" disabled={loading} className="mt-2 inline-flex h-12 items-center justify-center rounded-full bg-primary px-7 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-60">
            {loading ? "Enviando..." : "Reservar mi plaza\u00a0\u00a0→"}
          </button>
          <p className="text-center text-sm text-muted-foreground">Solo te escribimos sobre el club. Cero spam.</p>
        </form>
      </div>
    </section>
  )
}

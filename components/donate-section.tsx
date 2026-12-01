"use client"

import { useState } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import type { ReactNode } from "react"
import { Copy, Check, Share2, ShoppingBag, Wallet, BadgeCheck } from "lucide-react"
import { useLanguage } from "@/lib/i18n"

const bulgarianBank = {
  receiver: "Foundation Peperuda - Come Be Fly",
  iban: "BG43BUIN95615000780027",
  bic: "BUINBGSF"
}

const swissBank = {
  receiver: "Globe Mission Schweiz",
  address: "4934 Madiswil",
  iban: "CH56 0900 0000 4075 3969 1",
  reference: "Peperuda Bulgarien / GMS 497"
}

const germanPaypal = {
  url: "https://www.paypal.com/donate/?hosted_button_id=C6JNWZKBTBJ94",
  displayUrl: "paypal.com/donate",
  qr: "/images/qr-paypal-de.png"
}

export function DonateSection() {
  const [copiedField, setCopiedField] = useState<string | null>(null)
  const { t } = useLanguage()

  const bulgarianOnlinePayments = [
    {
      name: "PayPal",
      label: t.donate.scanPaypal,
      qr: "/images/qr-paypal.png",
      url: "https://paypal.me/peperuda",
      displayUrl: "paypal.me/peperuda"
    },
    {
      name: "Revolut",
      label: t.donate.scanRevolut,
      qr: "/images/qr-revolut.png",
      url: "https://checkout.revolut.com/pay/8ab1571e-666a-4580-8ded-75808935a0a1",
      displayUrl: "checkout.revolut.com"
    }
  ]

  const sponsorshipTiers = [
    { amount: "20", period: t.donate.perDay, description: t.donate.tierDay },
    { amount: "80", period: t.donate.perWeek, description: t.donate.tierWeek },
    { amount: "320", period: t.donate.perMonth, description: t.donate.tierMonth }
  ]

  const waysToHelp = [
    { icon: Share2, title: t.donate.waysToHelp.share.title, description: t.donate.waysToHelp.share.description },
    { icon: ShoppingBag, title: t.donate.waysToHelp.purchase.title, description: t.donate.waysToHelp.purchase.description },
    { icon: Wallet, title: t.donate.waysToHelp.finances.title, description: t.donate.waysToHelp.finances.description }
  ]

  const copyToClipboard = (text: string, field: string, stripSpaces = false) => {
    navigator.clipboard.writeText(stripSpaces ? text.replace(/\s/g, "") : text)
    setCopiedField(field)
    setTimeout(() => setCopiedField(null), 2000)
  }

  return (
    <section id="donate" className="py-24 lg:py-32 relative overflow-hidden">
      {/* Background with gradient */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-[#e8e4f0] via-[#d8d4e8] to-[#c5bfd9]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="h-px w-12 bg-primary/40" />
            <p className="text-primary font-medium tracking-wide uppercase text-sm">
              {t.donate.eyebrow}
            </p>
            <div className="h-px w-12 bg-primary/40" />
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-foreground italic text-balance mb-4">
            {t.donate.heading}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {t.donate.subtextBefore}
            <span className="italic text-primary">{t.donate.subtextQuilt}</span>
            {t.donate.subtextAfter}
          </p>
        </div>

        {/* Hero image for donate section */}
        <div className="relative max-w-3xl mx-auto mb-16 rounded-2xl overflow-hidden shadow-xl">
          <div className="relative aspect-[16/9]">
            <Image
              src="/images/giving-hands.jpg"
              alt="Hands nurturing a seedling symbolizing growth and giving"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
          </div>
          <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8 text-center">
            <h3 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-semibold text-white italic mb-2">
              {t.donate.heroTitle}
            </h3>
            <p className="text-white/90 max-w-xl mx-auto text-sm md:text-base">
              {t.donate.heroText}
            </p>
          </div>
        </div>

        {/* Invest today quote */}
        <div className="text-center mb-12">
          <p className="font-serif text-xl lg:text-2xl text-primary italic">
            {t.donate.investQuote}
          </p>
        </div>

        {/* Ways to help grid */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {waysToHelp.map((way) => (
            <div
              key={way.title}
              className="bg-card/80 backdrop-blur-sm rounded-2xl p-6 text-center border border-border hover:shadow-lg transition-shadow"
            >
              <div className="w-14 h-14 rounded-full bg-accent/50 flex items-center justify-center mx-auto mb-4">
                <way.icon className="w-6 h-6 text-primary" strokeWidth={1.5} />
              </div>
              <h4 className="font-serif text-xl font-semibold text-foreground uppercase tracking-wide mb-2">
                {way.title}
              </h4>
              <p className="text-sm text-muted-foreground">{way.description}</p>
            </div>
          ))}
        </div>

        {/* Donation accounts by country */}
        <div className="mb-16">
          <div className="text-center mb-8">
            <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-foreground mb-2">
              {t.donate.bankByCountryTitle}
            </h3>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              {t.donate.bankByCountryIntro}
            </p>
          </div>

          {/* Tax-deductible notice */}
          <div className="max-w-3xl mx-auto mb-8 flex items-start sm:items-center gap-3 rounded-xl border-2 border-primary/30 bg-card px-5 py-4 shadow-sm">
            <BadgeCheck className="w-6 h-6 text-primary shrink-0" />
            <p className="font-semibold text-foreground">{t.donate.taxDeductible}</p>
          </div>

          <div className="grid gap-6 items-start md:grid-cols-2 xl:grid-cols-3">
            {/* Bulgaria */}
            <CountryCard
              flag={<FlagBG />}
              country={t.donate.countryBulgaria}
              subtitle={t.donate.bulgariaSubtitle}
            >
              <CopyField label={t.donate.receiver} value={bulgarianBank.receiver} copied={copiedField === "bg-receiver"} onCopy={() => copyToClipboard(bulgarianBank.receiver, "bg-receiver")} />
              <CopyField label={t.donate.iban} value={bulgarianBank.iban} mono copied={copiedField === "bg-iban"} onCopy={() => copyToClipboard(bulgarianBank.iban, "bg-iban", true)} />
              <CopyField label={t.donate.bic} value={bulgarianBank.bic} mono copied={copiedField === "bg-bic"} onCopy={() => copyToClipboard(bulgarianBank.bic, "bg-bic", true)} />

              <div className="pt-4 mt-2 border-t border-border">
                <p className="text-xs text-muted-foreground uppercase tracking-wide text-center mb-4">
                  {t.donate.orDonateOnline}
                </p>
                <div className="grid grid-cols-2 gap-3">
                  {bulgarianOnlinePayments.map((payment) => (
                    <QrTile key={payment.name} {...payment} />
                  ))}
                </div>
              </div>
            </CountryCard>

            {/* Switzerland */}
            <CountryCard
              flag={<FlagCH />}
              country={t.donate.countrySwitzerland}
              subtitle={t.donate.switzerlandSubtitle}
              badge={t.donate.taxBadge}
            >
              <CopyField label={t.donate.receiver} value={swissBank.receiver} copied={copiedField === "ch-receiver"} onCopy={() => copyToClipboard(swissBank.receiver, "ch-receiver")} />
              <CopyField label={t.donate.address} value={swissBank.address} copied={copiedField === "ch-address"} onCopy={() => copyToClipboard(swissBank.address, "ch-address")} />
              <CopyField label={t.donate.iban} value={swissBank.iban} mono copied={copiedField === "ch-iban"} onCopy={() => copyToClipboard(swissBank.iban, "ch-iban", true)} />
              <div className="rounded-xl border-2 border-primary/30">
                <CopyField label={t.donate.reference} value={swissBank.reference} copied={copiedField === "ch-reference"} onCopy={() => copyToClipboard(swissBank.reference, "ch-reference")} />
                <p className="px-4 pb-3 pt-2 text-xs text-muted-foreground">{t.donate.referenceRequired}</p>
              </div>

              <div className="pt-4 mt-2 border-t border-border">
                <QrTile name="Swiss QR" label={t.donate.scanSwissQr} qr="/images/qr-swiss.png" />
              </div>
            </CountryCard>

            {/* Germany */}
            <CountryCard
              flag={<FlagDE />}
              country={t.donate.countryGermany}
              subtitle={t.donate.germanySubtitle}
              badge={t.donate.taxBadge}
            >
              <QrTile name="PayPal" label={t.donate.scanPaypal} qr={germanPaypal.qr} pixelated />
              <Button asChild size="lg" className="w-full">
                <a href={germanPaypal.url} target="_blank" rel="noopener noreferrer">
                  {t.donate.donateWithPaypal}
                </a>
              </Button>
            </CountryCard>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Right side - Sponsorship tiers */}
          <div>
            <h4 className="font-serif text-xl font-semibold text-foreground mb-2">
              {t.donate.becomeSponsor}
            </h4>
            <p className="text-muted-foreground mb-6">
              {t.donate.sponsorIntro}
            </p>
            
            <div className="space-y-4 mb-8">
              {sponsorshipTiers.map((tier) => (
                <div
                  key={tier.period}
                  className="flex items-center gap-4 p-4 bg-card/80 backdrop-blur-sm rounded-xl border border-border hover:shadow-md transition-shadow"
                >
                  <div className="text-center min-w-[80px]">
                    <span className="font-serif text-2xl font-bold text-primary">{tier.amount}</span>
                    <span className="text-sm text-primary ml-1">EUR</span>
                    <p className="text-xs text-muted-foreground">{tier.period}</p>
                  </div>
                  <div className="h-12 w-px bg-border" />
                  <p className="text-sm text-muted-foreground flex-1">{tier.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:pt-10">
            {/* Additional ways */}
            <div className="bg-accent/30 rounded-xl p-6">
              <h5 className="font-medium text-foreground mb-3">{t.donate.moreWaysTitle}</h5>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>{t.donate.moreWay1}</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>{t.donate.moreWay2}</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 text-center">
          <p className="text-muted-foreground">
            {t.donate.thankYou}
          </p>
        </div>
      </div>
    </section>
  )
}

function CountryCard({
  flag,
  country,
  subtitle,
  badge,
  children
}: {
  flag: ReactNode
  country: string
  subtitle: string
  badge?: string
  children: ReactNode
}) {
  return (
    <div className="bg-card rounded-2xl p-6 shadow-lg border border-border">
      <div className="flex items-start gap-3 mb-5 pb-5 border-b border-border">
        <div className="w-11 h-11 rounded-full overflow-hidden shrink-0 ring-1 ring-border shadow-sm">
          {flag}
        </div>
        <div className="min-w-0 flex-1">
          <h4 className="font-serif text-2xl font-semibold text-foreground leading-tight">{country}</h4>
          <p className="text-sm text-muted-foreground">{subtitle}</p>
          {badge && (
            <span className="mt-2 inline-flex items-center gap-1 rounded-full bg-primary/10 px-2.5 py-1 text-xs font-semibold text-primary">
              <BadgeCheck className="w-3.5 h-3.5" />
              {badge}
            </span>
          )}
        </div>
      </div>
      <div className="space-y-3">{children}</div>
    </div>
  )
}

function CopyField({
  label,
  value,
  mono,
  copied,
  onCopy
}: {
  label: string
  value: string
  mono?: boolean
  copied: boolean
  onCopy: () => void
}) {
  return (
    <div className="flex items-center justify-between gap-2 p-4 bg-secondary rounded-xl">
      <div className="min-w-0">
        <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">{label}</p>
        <p className={`font-medium text-foreground break-words ${mono ? "font-mono tracking-wider" : ""}`}>
          {value}
        </p>
      </div>
      <Button
        variant="ghost"
        size="sm"
        onClick={onCopy}
        aria-label={`Copy ${label}`}
        className="text-primary hover:text-primary h-8 w-8 p-0 shrink-0"
      >
        {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
      </Button>
    </div>
  )
}

function QrTile({
  name,
  label,
  qr,
  url,
  displayUrl,
  pixelated
}: {
  name: string
  label: string
  qr: string
  url?: string
  displayUrl?: string
  pixelated?: boolean
}) {
  return (
    <div className="flex flex-col items-center text-center p-4 bg-secondary rounded-xl">
      <div className="bg-white rounded-lg p-2 shadow-sm mb-3">
        <Image
          src={qr}
          alt={`QR code to donate via ${name}`}
          width={128}
          height={128}
          unoptimized={pixelated}
          className="w-28 h-28"
          style={pixelated ? { imageRendering: "pixelated" } : undefined}
        />
      </div>
      <p className="font-serif font-semibold text-foreground">{name}</p>
      <p className="text-xs text-muted-foreground">{label}</p>
      {url && (
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 text-xs font-medium text-primary hover:underline break-all"
        >
          {displayUrl}
        </a>
      )}
    </div>
  )
}

function FlagBG() {
  return (
    <svg viewBox="0 0 3 3" className="w-full h-full" aria-hidden="true" preserveAspectRatio="none">
      <rect width="3" height="1" fill="#fff" />
      <rect y="1" width="3" height="1" fill="#00966E" />
      <rect y="2" width="3" height="1" fill="#D62612" />
    </svg>
  )
}

function FlagDE() {
  return (
    <svg viewBox="0 0 3 3" className="w-full h-full" aria-hidden="true" preserveAspectRatio="none">
      <rect width="3" height="1" fill="#000" />
      <rect y="1" width="3" height="1" fill="#DD0000" />
      <rect y="2" width="3" height="1" fill="#FFCE00" />
    </svg>
  )
}

function FlagCH() {
  return (
    <svg viewBox="0 0 32 32" className="w-full h-full" aria-hidden="true">
      <rect width="32" height="32" fill="#DA291C" />
      <rect x="13" y="6" width="6" height="20" fill="#fff" />
      <rect x="6" y="13" width="20" height="6" fill="#fff" />
    </svg>
  )
}

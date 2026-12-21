'use client';

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, BadgeCheck, FileText, Mail, Phone } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import type { IconType } from 'react-icons';
import { FaLinkedinIn } from 'react-icons/fa';
import { SiFacebook, SiInstagram, SiTelegram, SiWhatsapp, SiX, SiYoutube } from 'react-icons/si';
import type { Announcement } from '@/lib/announcements';
import { cn } from '@/lib/cn';
import { EASE_OUT_EXPO } from '@/lib/motion';
import type { PublicSiteSettings, SocialLinks } from '@/lib/site-settings';

const DISPLAY_MS = 5200;

const SOCIALS: Array<{ key: keyof SocialLinks; icon: IconType; label: string; hover: string }> = [
  { key: 'linkedin', icon: FaLinkedinIn, label: 'LinkedIn', hover: 'hover:text-[#5aa9ff]' },
  { key: 'instagram', icon: SiInstagram, label: 'Instagram', hover: 'hover:text-[#ff6b9a]' },
  { key: 'facebook', icon: SiFacebook, label: 'Facebook', hover: 'hover:text-[#5b9bff]' },
  { key: 'youtube', icon: SiYoutube, label: 'YouTube', hover: 'hover:text-[#ff5a5a]' },
  { key: 'twitter', icon: SiX, label: 'X / Twitter', hover: 'hover:text-white' },
  { key: 'telegram', icon: SiTelegram, label: 'Telegram', hover: 'hover:text-[#4cc3ff]' },
  { key: 'whatsapp', icon: SiWhatsapp, label: 'WhatsApp', hover: 'hover:text-[#3ee07f]' },
];

function telHref(phone: string) {
  return `tel:${phone.replace(/[^\d+]/g, '')}`;
}

function Ticker({ announcements }: { announcements: Announcement[] }) {
  const reduceMotion = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = announcements.length;

  useEffect(() => {
    if (count < 2 || paused) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % count), DISPLAY_MS);
    return () => window.clearInterval(id);
  }, [count, paused]);

  if (!count) return null;
  const current = announcements[index % count];

  const body = (
    <span className="inline-flex min-w-0 items-center gap-1.5">
      <span className="truncate">{current.message}</span>
      {current.link ? <ArrowUpRight className="size-3.5 shrink-0 text-[#8DB9F0] transition-transform group-hover:-translate-y-px group-hover:translate-x-px" aria-hidden /> : null}
    </span>
  );

  return (
    <div
      className="flex min-w-0 flex-1 items-center gap-2 sm:gap-3"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-live="polite"
    >
      <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-white/[0.07] py-0.5 pl-1.5 pr-2 text-[9px] font-bold uppercase tracking-[0.16em] text-[#8DB9F0] ring-1 ring-inset ring-white/10 sm:gap-2 sm:py-1 sm:pl-2 sm:pr-2.5 sm:text-[10px] sm:tracking-[0.18em]">
        <span className="nav-live relative inline-flex size-1.5 rounded-full bg-emerald-400 text-emerald-400" aria-hidden />
        New
      </span>
      <div className="relative h-6 min-w-0 flex-1 overflow-hidden">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.div
            key={`${index}-${current.id}`}
            initial={reduceMotion ? { opacity: 0 } : { y: '110%', opacity: 0, filter: 'blur(6px)' }}
            animate={{ y: '0%', opacity: 1, filter: 'blur(0px)' }}
            exit={reduceMotion ? { opacity: 0 } : { y: '-110%', opacity: 0, filter: 'blur(6px)' }}
            transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
            className="absolute inset-0 flex items-center text-[12px] font-medium text-white/90 sm:text-[13px]"
          >
            {current.link ? (
              <Link href={current.link} className="group inline-flex min-w-0 items-center hover:text-white">
                {body}
              </Link>
            ) : (
              body
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

export function SiteUtilityBar({ settings, announcements }: { settings: PublicSiteSettings | null; announcements: Announcement[] }) {
  const contact = settings?.contact;
  const socials = SOCIALS.filter((s) => (settings?.socialLinks?.[s.key] ?? '').trim());
  const hasContact = Boolean(contact?.phone || contact?.email || contact?.gstin || contact?.isoCertification || socials.length);

  if (!announcements.length && !hasContact) return null;

  return (
    <div className="nav-aurora relative overflow-hidden text-white">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(40%_140%_at_15%_0%,rgb(56_189_248/0.18),transparent_70%),radial-gradient(35%_140%_at_85%_100%,rgb(141_185_240/0.16),transparent_70%)]" aria-hidden />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-linear-to-r from-transparent via-white/20 to-transparent" aria-hidden />
      <div className="relative mx-auto flex h-10 max-w-7xl items-center gap-2 px-2.5 sm:gap-4 sm:px-6 lg:px-8">
        {announcements.length ? <Ticker announcements={announcements} /> : <span className="flex-1" />}

        {hasContact ? (
          <div className="hidden shrink-0 items-center gap-1 text-[12px] text-white/75 md:flex">
            {contact?.phone ? (
              <a href={telHref(contact.phone)} className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2 py-1 transition-colors hover:bg-white/10 hover:text-white">
                <Phone className="size-3.5 shrink-0 text-[#8DB9F0]" aria-hidden />
                {contact.phone}
              </a>
            ) : null}
            {contact?.email ? (
              <a href={`mailto:${contact.email}`} className="hidden items-center gap-1.5 whitespace-nowrap rounded-full px-2 py-1 transition-colors hover:bg-white/10 hover:text-white lg:inline-flex">
                <Mail className="size-3.5 shrink-0 text-[#F5B69E]" aria-hidden />
                {contact.email}
              </a>
            ) : null}
            {contact?.gstin ? (
              <span className="hidden items-center gap-1.5 whitespace-nowrap rounded-full bg-white/[0.07] px-2.5 py-1 font-medium text-[#E9E8F8] ring-1 ring-inset ring-white/12 xl:inline-flex">
                <FileText className="size-3.5 shrink-0 text-[#8DB9F0]" aria-hidden />
                GST: {contact.gstin}
              </span>
            ) : null}
            {contact?.isoCertification ? (
              <span className="hidden items-center gap-1.5 whitespace-nowrap rounded-full bg-emerald-400/10 px-2.5 py-1 font-medium text-emerald-200 ring-1 ring-inset ring-emerald-300/20 xl:inline-flex">
                <BadgeCheck className="size-3.5 shrink-0" aria-hidden />
                {contact.isoCertification.replace(/^an\s+/i, '')}
              </span>
            ) : null}
            {socials.length ? (
              <>
                <span className="mx-1.5 h-4 w-px bg-white/15" aria-hidden />
                <ul className="flex items-center" aria-label="Social media">
                  {socials.map(({ key, icon: Icon, label, hover }) => (
                    <li key={key}>
                      <a
                        href={settings?.socialLinks?.[key]}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={label}
                        className={cn('inline-flex size-7 items-center justify-center rounded-full text-white/60 transition-all duration-300 hover:-translate-y-px hover:bg-white/10', hover)}
                      >
                        <Icon size={13} aria-hidden />
                      </a>
                    </li>
                  ))}
                </ul>
              </>
            ) : null}
          </div>
        ) : null}
      </div>
    </div>
  );
}

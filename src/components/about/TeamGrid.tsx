'use client'

import { useRef } from 'react'
import { useInView } from 'framer-motion'
import { useTranslations } from 'next-intl'
import { TeamCard } from './TeamCard'

export function TeamGrid() {
  const t = useTranslations('about.team')
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-10%' })

  const members = [
    { name: t('members.0.name'), role: t('members.0.role'), bio: t('members.0.bio') },
    { name: t('members.1.name'), role: t('members.1.role'), bio: t('members.1.bio') },
    { name: t('members.2.name'), role: t('members.2.role'), bio: t('members.2.bio') },
    { name: t('members.3.name'), role: t('members.3.role'), bio: t('members.3.bio') },
    { name: t('members.4.name'), role: t('members.4.role'), bio: t('members.4.bio') },
  ]

  return (
    <section aria-labelledby="team-heading">
      <p className="font-mono text-xs uppercase tracking-widest text-accent">{t('eyebrow')}</p>
      <h2 id="team-heading" className="mt-3 text-2xl font-semibold tracking-tight md:text-3xl">
        {t('heading')}
      </h2>

      <div
        ref={ref}
        className="mt-12 grid grid-cols-1 gap-10 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5"
      >
        {members.map((member, i) => (
          <TeamCard
            key={member.name}
            name={member.name}
            role={member.role}
            bio={member.bio}
            index={i}
            inView={inView}
          />
        ))}
      </div>
    </section>
  )
}

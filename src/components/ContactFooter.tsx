import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Github, Globe, Linkedin, Mail } from 'lucide-react';
import { portfolioData, SocialLink } from '../data/portfolio';
import { Reveal, ScrollSection, SectionHeader, TechCard } from './MotionPrimitives';
import { playEtherealChime } from './SoundController';

function getSocialIcon(platform: SocialLink['platform']) {
  switch (platform) {
    case 'email':
      return Mail;
    case 'github':
      return Github;
    case 'linkedin':
      return Linkedin;
    case 'other':
    default:
      return Globe;
  }
}

export function ContactFooter() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = (text: string) => {
    navigator.clipboard?.writeText(text).catch(() => {});
    playEtherealChime(987.77, 0.28, 0.04);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <>
      <ScrollSection id="contact" label="CONTACT" className="py-16 sm:py-24 md:py-32 px-4 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <SectionHeader
            eyebrow="Contact"
            title={portfolioData.contact.heading}
            description={portfolioData.contact.subheading}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {portfolioData.contact.links.map((link, index) => {
              const Icon = getSocialIcon(link.platform);
              const isExternal = link.href.startsWith('http');
              const isEmail = link.platform === 'email';
              const direction = index % 2 === 0 ? 'left' : 'right';
              return (
                <Reveal key={link.label} direction={direction} delay={index * 0.07}>
                  <TechCard className="h-full">
                    <div className="relative flex min-h-[120px] sm:min-h-0 h-full flex-col justify-between p-5 sm:p-6">
                      <div className="flex items-center justify-between">
                        <a
                          href={link.href}
                          target={isExternal ? '_blank' : undefined}
                          rel={isExternal ? 'noreferrer' : undefined}
                          aria-label={link.label}
                          className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-300/15 bg-[#050A14]/60 text-[#B0C4DE] transition-all duration-300 group-hover:scale-110 group-hover:text-[#FFB703] group-hover:border-[#FFB703]/45"
                        >
                          <Icon className="h-5 w-5" />
                        </a>

                        {isEmail ? (
                          <button
                            type="button"
                            onClick={() => handleCopyEmail(link.handlePlaceholder)}
                            aria-label="Copy email address"
                            className={`relative z-20 inline-flex cursor-pointer items-center gap-1 rounded-full border px-2.5 py-1 text-[10px] font-medium uppercase tracking-wider transition-all ${
                              copied
                                ? 'border-[#FFB703]/60 bg-[#FFB703]/15 text-[#FFB703]'
                                : 'border-slate-300/15 bg-[#050A14]/50 text-[#B0C4DE] hover:border-[#FFB703]/45 hover:text-[#FFB703]'
                            }`}
                          >
                            {copied ? (
                              <>
                                <Check className="h-3 w-3" />
                                <span>Copied</span>
                              </>
                            ) : (
                              <>
                                <Copy className="h-3 w-3" />
                                <span>Copy</span>
                              </>
                            )}
                          </button>
                        ) : (
                          <a
                            href={link.href}
                            target={isExternal ? '_blank' : undefined}
                            rel={isExternal ? 'noreferrer' : undefined}
                            aria-label={`Open ${link.label}`}
                            className="text-[#B0C4DE]/70 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-[#FFB703]"
                          >
                            <ArrowUpRight className="h-4 w-4" />
                          </a>
                        )}
                      </div>

                      <a
                        href={link.href}
                        target={isExternal ? '_blank' : undefined}
                        rel={isExternal ? 'noreferrer' : undefined}
                        className="mt-6 block focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB703] rounded"
                      >
                        <p className="font-display text-base font-semibold text-[#F8F9FA] transition-colors group-hover:text-[#FFB703]">
                          {link.label}
                        </p>
                        <p className="mt-1 text-xs text-[#B0C4DE] truncate">
                          {link.handlePlaceholder}
                        </p>
                      </a>
                    </div>
                  </TechCard>
                </Reveal>
              );
            })}
          </div>
        </div>
      </ScrollSection>

      <footer className="relative overflow-hidden border-t border-slate-300/15 bg-[#050A14]/90 pt-8 pb-24 md:pb-8 px-4 sm:px-6">
        {/* Footer horizon portal ring (static CSS spin, zero scroll listeners) */}
        <div
          aria-hidden="true"
          className="portal-orbit pointer-events-none absolute -bottom-24 left-1/2 -translate-x-1/2 opacity-75"
        >
          <div className="portal-ring animate-[spin_50s_linear_infinite]">
            <span />
            <span />
            <span />
          </div>
        </div>
        <div className="relative z-10 mx-auto flex max-w-6xl flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4 text-center sm:text-left text-xs text-[#B0C4DE]/80">
          <p className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[#FFB703]" />
            <span>
              © {new Date().getFullYear()} {portfolioData.identity.name}. All rights reserved.
            </span>
          </p>
          <p>{portfolioData.identity.availabilityNote}</p>
        </div>
      </footer>
    </>
  );
}

"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ContactChoiceTrigger } from "@/components/brand/ContactChoiceModal";
import { primaryCtaClassNames, secondaryCtaClassNames } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { TextType } from "@/components/ui/TextType";
import { useLocale } from "@/contexts/LocaleContext";
import { transitionBase } from "@/lib/motion";
import {
  CONTACT_FULL_NAME,
  CONTACT_INN,
  CONTACT_STATUS,
  MAILTO_CONTACT_URL,
  MAX_CHANNEL_URL,
  TELEGRAM_BOT_URL,
  TELEGRAM_CHANNEL_URL,
  VK_URL,
} from "@/lib/site";

const panel = {
  initial: { opacity: 0, y: 12 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-10% 0px" },
  transition: transitionBase,
};

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="grid gap-1 border-b border-border/20 py-4 sm:grid-cols-[minmax(0,0.35fr)_1fr] sm:items-center sm:gap-6">
      <dt className="text-editorial-label font-semibold tracking-wide text-muted">{label}</dt>
      <dd className="text-editorial-base text-foreground">{children}</dd>
    </div>
  );
}

const linkClass = "break-all text-accent underline-offset-4 transition-opacity hover:underline hover:opacity-90";

export function ContactsContent() {
  const { t, locale } = useLocale();
  const reduceMotion = useReducedMotion();

  const heroTitle = reduceMotion ? (
    <h1 className="heading-hero mt-5 max-w-[22ch] sm:max-w-[28ch]" aria-label={t("contactsPage.title")}>{t("contactsPage.title")}</h1>
  ) : (
    <h1 className="heading-hero mt-5 max-w-[22ch] sm:max-w-[28ch]" aria-label={t("contactsPage.title")}>
      <TextType
        key={`${locale}-contacts-h1`}
        text={t("contactsPage.title")}
        loop={false}
        allowDelete={false}
        startOnVisible={false}
        typingSpeed={36}
        pauseDuration={0}
        showCursor
        hideCursorAfterMs={2000}
        cursorCharacter="_"
        cursorClassName="text-[rgb(var(--heading))] opacity-80"
        className="font-display text-editorial-hero font-normal leading-[1.04] tracking-[-0.038em]"
      />
    </h1>
  );

  return (
    <Container className="pb-section-lg pt-section-sm sm:pt-section-md">
      <header className="relative rounded-lg border border-border/20 bg-card p-6 transition-[border-color,opacity] duration-200 ease-out hover:border-border/35 hover:opacity-[0.98] sm:p-8">
        <p className="eyebrow">{t("contactsPage.heroEyebrow")}</p>
        {heroTitle}
        <p className="mt-7 max-w-prose border-l-4 border-primary pl-5 text-editorial-body-lg font-medium leading-snug text-foreground">
          {t("contactsPage.intro")}
        </p>
        <div className="mt-10 flex max-w-2xl flex-col gap-3 sm:flex-row sm:gap-4">
          <a
            href={TELEGRAM_BOT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={`${primaryCtaClassNames("lg")} h-12 min-h-[3rem] flex-1 px-6 text-editorial-sm`}
          >
            {t("contactDialog.telegram")}
          </a>
          <ContactChoiceTrigger className={`${secondaryCtaClassNames("lg")} h-12 min-h-[3rem] flex-1 px-6 text-editorial-sm`}>
            {t("contactDialog.title")}
          </ContactChoiceTrigger>
        </div>
      </header>

      <div className="mt-12 sm:mt-14">
        <h2 className="text-editorial-label font-semibold tracking-wide text-muted">
          {t("contactsPage.legalBlockTitle")}
        </h2>
      </div>

      <motion.div {...panel} className="mt-6 rounded-lg border border-border/20 bg-card p-6 sm:p-8">
        <dl>
          <Row label={t("contactsPage.nameLabel")}>{CONTACT_FULL_NAME}</Row>
          <Row label={t("contactsPage.emailLabel")}>
            <a href={MAILTO_CONTACT_URL} className={linkClass}>{t("contactsPage.writeEmail")}</a>
          </Row>
          <Row label={t("contactsPage.tgBotLabel")}>
            <a href={TELEGRAM_BOT_URL} className={linkClass} target="_blank" rel="noopener noreferrer">
              {t("contactsPage.openBot")}
            </a>
          </Row>
          {[
            { label: t("contactsPage.tgChannelLabel"), href: TELEGRAM_CHANNEL_URL },
            { label: t("contactsPage.vkLabel"), href: VK_URL },
            { label: t("contactsPage.maxLabel"), href: MAX_CHANNEL_URL },
          ].map(({ label, href }) => (
            <Row key={href} label={label}>
              <a href={href} className={linkClass} target="_blank" rel="noopener noreferrer">
                {href.replace(/^https?:\/\//, "")}
              </a>
            </Row>
          ))}
          <Row label={t("contactsPage.statusLabel")}>{CONTACT_STATUS}</Row>
          <Row label={t("contactsPage.innLabel")}>{CONTACT_INN}</Row>
        </dl>
      </motion.div>
    </Container>
  );
}

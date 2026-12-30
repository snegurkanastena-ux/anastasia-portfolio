/**
 * Публичное имя в интерфейсе (не путать с юридическим ФИО `CONTACT_FULL_NAME`).
 * Должно совпадать с `brand.name` в `src/messages/ru.json` / `en.json`.
 */
export const BRAND_DISPLAY_NAME_RU = "Анастасия Мельникова";
export const BRAND_DISPLAY_NAME_EN = "Anastasia Melnikova";

/** Реальные внешние URL — не дублировать «плейсхолдерами» в UI. */
export const PAYMENT_URL = "https://melnikova-sites.payform.ru/";

export const TELEGRAM_BOT_URL = "https://t.me/melnikova_sites_bot";
export const TELEGRAM_CHANNEL_URL = "https://t.me/melnikova_sites";
export const MAX_CHANNEL_URL = "https://max.ru/channel_melnikova_sites";
export const VK_URL = "https://vk.ru/melnikova_sites";
export const EMAIL_CONTACT = "neuroera@yandex.com";

/** Явный mailto без query — как в ТЗ. */
export const MAILTO_CONTACT_URL = "mailto:" + EMAIL_CONTACT;

/** Юр. и контактные данные — только как в ТЗ, не дублировать в переводах значения. */
export const CONTACT_FULL_NAME = "Мельникова Анастасия Викторовна";
export const CONTACT_STATUS = "самозанятая";
export const CONTACT_INN = "591111416790";

const personalSiteUrl = "https://melnikova-digital.vercel.app/";

export const PROJECT_CASES = [
  {
    id: "melanomusic",
    href: "https://melanomusic.ru/",
    coverSrc:
      "https://api.microlink.io/?url=https%3A%2F%2Fmelanomusic.ru&screenshot=true&meta=false&embed=screenshot.url&viewport.width=1280&viewport.height=960&viewport.deviceScaleFactor=1",
  },
  {
    id: "personal-site",
    href: personalSiteUrl,
    coverSrc: personalSiteUrl + "images/projects/anastasia-home.jpg",
  },
  {
    id: "songmuse",
    href: "https://song-muse-ai-89.lovable.app/",
    coverSrc:
      "https://api.microlink.io/?url=https%3A%2F%2Fsong-muse-ai-89.lovable.app%2F&screenshot=true&meta=false&embed=screenshot.url&viewport.width=1280&viewport.height=960&viewport.deviceScaleFactor=1",
  },
  {
    id: "salieva",
    href: "https://snegurkanastena-ux.github.io/ekaterina-salieva-site/",
    coverSrc:
      "https://api.microlink.io/?url=https%3A%2F%2Fsnegurkanastena-ux.github.io%2Fekaterina-salieva-site%2F&screenshot=true&meta=false&embed=screenshot.url&viewport.width=1280&viewport.height=960&viewport.deviceScaleFactor=1",
  },
  {
    id: "runcoffee",
    href: "https://snegurkanastena-ux.github.io/run-coffee-demo/",
    coverSrc:
      "https://api.microlink.io/?url=https%3A%2F%2Fsnegurkanastena-ux.github.io%2Frun-coffee-demo%2F&screenshot=true&meta=false&embed=screenshot.url&viewport.width=1280&viewport.height=960&viewport.deviceScaleFactor=1",
    screenshots: [
      "/images/projects/runcoffee-app-content.png",
      "/images/projects/runcoffee-club-dashboard.png",
      "/images/projects/runcoffee-club-payment.png",
    ],
  },
  {
    id: "rada",
    href: "https://snegurkanastena-ux.github.io/rada-demo/",
    coverSrc:
      "https://api.microlink.io/?url=https%3A%2F%2Fsnegurkanastena-ux.github.io%2Frada-demo%2F&screenshot=true&meta=false&embed=screenshot.url&viewport.width=1280&viewport.height=960&viewport.deviceScaleFactor=1",
  },
  {
    id: "t2academy",
    href: "https://snegurkanastena-ux.github.io/t2-sales-training-platform/#top",
    coverSrc:
      "https://api.microlink.io/?url=https%3A%2F%2Fsnegurkanastena-ux.github.io%2Ft2-sales-training-platform%2F%23top&screenshot=true&meta=false&embed=screenshot.url&viewport.width=1280&viewport.height=960&viewport.deviceScaleFactor=1",
  },
  {
    id: "transformationCoach",
    coverSrc: "/images/projects/transformation-coach-cover.png",
    screenshots: ["/images/projects/transformation-coach-content.png"],
  },
  {
    id: "openclawKuzya",
    coverSrc: "/images/projects/openclaw-kuzya-avatar-cover.png",
  },
  {
    id: "businessStickers",
    coverSrc: "/images/projects/business-stickers-cover.png",
  },
  {
    id: "taskplanner",
    href: "https://www.rustore.ru/catalog/app/com.employee.taskmanager.personal",
    coverSrc: "/images/projects/taskplanner-cover.svg",
    screenshots: ["/images/projects/android-tasks-home.jpg", "/images/projects/android-tasks-calendar.jpg"],
  },
  {
    id: "reportapp",
    coverSrc: "/images/projects/reportapp.svg",
  },
] as const;

export type ProjectCaseId = (typeof PROJECT_CASES)[number]["id"];

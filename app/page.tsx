"use client";

import { useState } from "react";

type Lang = "en" | "ru";

const T = {
  en: {
    nav: { projects: "Projects", skills: "Skills", contact: "Contact" },
    hero: {
      greeting: "// hello, I'm",
      name: "Aisha Ilakhunova",
      title: "Junior Developer · Open to Freelance",
      bio: "CS student with real shipping experience. Built a production Telegram bot for a paying client and developed a complete React Native mobile app MVP from scratch. Comfortable with Python, TypeScript, React Native, Supabase, and AI tools.",
      cta1: "View Projects",
      cta2: "Contact Me",
    },
    skills: {
      label: "// skills",
      heading: "What I work with",
    },
    projects: {
      label: "// projects",
      heading: "What I've built",
    },
    contact: {
      label: "// contact",
      heading: "Let's work together",
      sub: "Open to freelance projects — Telegram bots, mobile apps, web development.",
    },
    footer: "© 2025 Aisha Ilakhunova",
  },
  ru: {
    nav: { projects: "Проекты", skills: "Навыки", contact: "Контакты" },
    hero: {
      greeting: "// привет, я",
      name: "Аиша Илахунова",
      title: "Junior-разработчик · Открыта к фрилансу",
      bio: "Студентка с реальным опытом разработки. Создала production Telegram-бота для платного клиента и разработала полноценный MVP мобильного приложения на React Native с нуля. Уверенно работаю с Python, TypeScript, React Native, Supabase и AI-инструментами.",
      cta1: "Мои проекты",
      cta2: "Написать мне",
    },
    skills: {
      label: "// навыки",
      heading: "С чем я работаю",
    },
    projects: {
      label: "// проекты",
      heading: "Что я создала",
    },
    contact: {
      label: "// контакты",
      heading: "Давайте работать вместе",
      sub: "Открыта к фриланс-проектам — Telegram-боты, мобильные приложения, веб-разработка.",
    },
    footer: "© 2025 Аиша Илахунова",
  },
};

const SKILLS = {
  en: [
    { category: "Languages", items: ["Python", "TypeScript", "JavaScript"] },
    { category: "Mobile", items: ["React Native", "Expo", "NativeWind", "EAS Build"] },
    { category: "Backend & DB", items: ["Supabase", "PostgreSQL", "SQLite", "aiosqlite"] },
    { category: "Tools", items: ["Git", "GitHub", "Render", "Docker basics"] },
    { category: "AI Tools", items: ["Claude", "Cursor", "GitHub Copilot", "Prompt engineering"] },
  ],
  ru: [
    { category: "Языки", items: ["Python", "TypeScript", "JavaScript"] },
    { category: "Мобильная разработка", items: ["React Native", "Expo", "NativeWind", "EAS Build"] },
    { category: "Бэкенд и БД", items: ["Supabase", "PostgreSQL", "SQLite", "aiosqlite"] },
    { category: "Инструменты", items: ["Git", "GitHub", "Render", "Docker basics"] },
    { category: "AI-инструменты", items: ["Claude", "Cursor", "GitHub Copilot", "Prompt engineering"] },
  ],
};

const PROJECTS = {
  en: [
    {
      title: "Valentine Shop Bot",
      type: "Freelance Project · 2025",
      description:
        "Production Telegram bot for a real paying client — an online clothing and accessories store. Handles the full customer journey from catalog browsing to order checkout.",
      features: [
        "Bilingual interface (Russian / Uzbek)",
        "Product catalog with categories & photo cards",
        "Shopping cart and multi-step checkout",
        "Admin panel: add, edit, delete, hide products",
        "Real-time order notifications with approve / reject",
        "Deployed on Render with UptimeRobot keep-alive",
      ],
      stack: ["Python", "python-telegram-bot", "aiosqlite", "SQLite", "Render"],
      links: [
        { label: "Live Bot", href: "https://t.me/Valentine_shop_Evellyn_n_bot" },
        { label: "GitHub", href: "https://github.com/Aisha-I-Dev/telegram-bot-project-1--valentine-shop-bot-" },
      ],
      accent: "#a78bfa",
    },
    {
      title: "Outplay — Mobile App MVP",
      type: "Lead Developer (Contract) · 2025",
      description:
        "Complete React Native mobile app MVP built from scratch. Helps teenagers spend more time offline by creating and joining real-world activities with gamification.",
      features: [
        "Passwordless OTP authentication via Supabase",
        "Realtime activity feed with live participation updates",
        "Activity creation, joining, and management",
        "Offline streak gamification system",
        "Row Level Security on all database tables",
        "Android APK builds via EAS Build",
      ],
      stack: ["React Native", "Expo", "TypeScript", "Supabase", "PostgreSQL", "NativeWind"],
      links: [
        { label: "GitHub", href: "https://github.com/Aisha-I-Dev/Outplay_MVP" },
      ],
      accent: "#34d399",
    },
  ],
  ru: [
    {
      title: "Valentine Shop Bot",
      type: "Фриланс-проект · 2025",
      description:
        "Production Telegram-бот для реального платного клиента — интернет-магазина одежды и аксессуаров из Китая. Ведёт покупателя от просмотра каталога до оформления заказа.",
      features: [
        "Двуязычный интерфейс (русский / узбекский)",
        "Каталог товаров с категориями и карточками с фото",
        "Корзина и многошаговое оформление заказа",
        "Админ-панель: добавление, редактирование, удаление товаров",
        "Уведомления о заказах с кнопками подтвердить / отклонить",
        "Задеплоен на Render с мониторингом UptimeRobot",
      ],
      stack: ["Python", "python-telegram-bot", "aiosqlite", "SQLite", "Render"],
      links: [
        { label: "Живой бот", href: "https://t.me/Valentine_shop_Evellyn_n_bot" },
        { label: "GitHub", href: "https://github.com/Aisha-I-Dev/telegram-bot-project-1--valentine-shop-bot-" },
      ],
      accent: "#a78bfa",
    },
    {
      title: "Outplay — MVP мобильного приложения",
      type: "Ведущий разработчик (контракт) · 2025",
      description:
        "Полноценный MVP мобильного приложения на React Native, написанный с нуля. Помогает подросткам проводить больше времени офлайн через создание и участие в реальных активностях.",
      features: [
        "Беспарольная OTP-аутентификация через Supabase",
        "Лента активностей в реальном времени",
        "Создание активностей, вступление и управление",
        "Геймификация — офлайн-стрик",
        "Row Level Security на всех таблицах БД",
        "Сборка Android APK через EAS Build",
      ],
      stack: ["React Native", "Expo", "TypeScript", "Supabase", "PostgreSQL", "NativeWind"],
      links: [
        { label: "GitHub", href: "https://github.com/Aisha-I-Dev/Outplay_MVP" },
      ],
      accent: "#34d399",
    },
  ],
};

const CONTACTS = [
  { label: { en: "Telegram", ru: "Telegram" }, value: "@Aisha_builds", href: "https://t.me/Aisha_builds" },
  { label: { en: "WhatsApp", ru: "WhatsApp" }, value: "+998 97 900-36-06", href: "https://wa.me/998979003606" },
  { label: { en: "Email", ru: "Email" }, value: "aisha.apelsin@gmail.com", href: "mailto:aisha.apelsin@gmail.com" },
  { label: { en: "GitHub", ru: "GitHub" }, value: "Aisha-I-Dev", href: "https://github.com/Aisha-I-Dev" },
  { label: { en: "LinkedIn", ru: "LinkedIn" }, value: "Aisha Ilakhunova", href: "https://www.linkedin.com/in/aisha-ilaxunova-201a65415" },
];

const NOTION_LINKS = {
  en: "https://app.notion.com/p/Aisha-Portfolio-37cedf791e9e802c8a16d1c87123a97d?source=copy_link",
  ru: "https://app.notion.com/p/37cedf791e9e8060859aff5aef7859a1?source=copy_link",
};

export default function Home() {
  const [lang, setLang] = useState<Lang>("en");
  const t = T[lang];

  return (
    <main className="min-h-screen" style={{ background: "#0d0d14", color: "#e8e8f0" }}>
      {/* NAV */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex justify-between items-center px-8 py-4"
        style={{ background: "rgba(13,13,20,0.85)", backdropFilter: "blur(12px)", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
        <span className="font-semibold tracking-wide" style={{ color: "#a78bfa" }}>aisha.dev</span>
        <div className="flex items-center gap-6 text-sm" style={{ color: "#9ca3af" }}>
          <a href="#projects" className="hover:text-white transition-colors">{t.nav.projects}</a>
          <a href="#skills" className="hover:text-white transition-colors">{t.nav.skills}</a>
          <a href="#contact" className="hover:text-white transition-colors">{t.nav.contact}</a>
          <button
            onClick={() => setLang(lang === "en" ? "ru" : "en")}
            className="px-3 py-1 rounded-md text-xs font-semibold transition-colors"
            style={{ border: "1px solid rgba(167,139,250,0.4)", color: "#a78bfa" }}>
            {lang === "en" ? "RU" : "EN"}
          </button>
        </div>
      </nav>

      {/* HERO */}
      <section className="flex flex-col justify-center min-h-screen px-8 max-w-4xl mx-auto pt-20">
        <p className="text-sm font-mono mb-4" style={{ color: "#a78bfa" }}>{t.hero.greeting}</p>
        <h1 className="text-5xl font-bold mb-3" style={{ color: "#f1f0ff" }}>{t.hero.name}</h1>
        <h2 className="text-2xl font-light mb-6" style={{ color: "#a78bfa" }}>{t.hero.title}</h2>
        <p className="text-lg leading-relaxed max-w-2xl mb-10" style={{ color: "#9ca3af" }}>{t.hero.bio}</p>
        <div className="flex gap-4 flex-wrap">
          <a href="#projects" className="px-6 py-3 rounded-lg font-medium transition-opacity hover:opacity-80"
            style={{ background: "#a78bfa", color: "#0d0d14" }}>{t.hero.cta1}</a>
          <a href="#contact" className="px-6 py-3 rounded-lg font-medium transition-opacity hover:opacity-80"
            style={{ border: "1px solid #a78bfa", color: "#a78bfa" }}>{t.hero.cta2}</a>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="px-8 py-24 max-w-4xl mx-auto">
        <p className="text-sm font-mono mb-2" style={{ color: "#a78bfa" }}>{t.skills.label}</p>
        <h2 className="text-3xl font-bold mb-12" style={{ color: "#f1f0ff" }}>{t.skills.heading}</h2>
        <div className="grid grid-cols-2 gap-6 sm:grid-cols-5">
          {SKILLS[lang].map((group) => (
            <div key={group.category} className="rounded-xl p-5"
              style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}>
              <p className="text-xs font-semibold mb-3 uppercase tracking-widest" style={{ color: "#a78bfa" }}>
                {group.category}
              </p>
              <ul className="space-y-1">
                {group.items.map((item) => (
                  <li key={item} className="text-sm" style={{ color: "#d1d5db" }}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="px-8 py-24 max-w-4xl mx-auto">
        <p className="text-sm font-mono mb-2" style={{ color: "#a78bfa" }}>{t.projects.label}</p>
        <h2 className="text-3xl font-bold mb-12" style={{ color: "#f1f0ff" }}>{t.projects.heading}</h2>
        <div className="flex flex-col gap-8">
          {PROJECTS[lang].map((p) => (
            <div key={p.title} className="rounded-2xl p-8"
              style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)" }}>
              <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                <div>
                  <h3 className="text-xl font-bold mb-1" style={{ color: "#f1f0ff" }}>{p.title}</h3>
                  <p className="text-sm" style={{ color: p.accent }}>{p.type}</p>
                </div>
                <div className="flex gap-3">
                  {p.links.map((l) => (
                    <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer"
                      className="text-sm px-4 py-1.5 rounded-lg transition-opacity hover:opacity-70"
                      style={{ border: `1px solid ${p.accent}`, color: p.accent }}>
                      {l.label}
                    </a>
                  ))}
                </div>
              </div>
              <p className="mb-5 leading-relaxed" style={{ color: "#9ca3af" }}>{p.description}</p>
              <ul className="mb-6 space-y-1">
                {p.features.map((f) => (
                  <li key={f} className="text-sm flex gap-2" style={{ color: "#d1d5db" }}>
                    <span style={{ color: p.accent }}>▸</span>{f}
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-2">
                {p.stack.map((s) => (
                  <span key={s} className="text-xs px-3 py-1 rounded-full"
                    style={{ background: "rgba(255,255,255,0.06)", color: "#9ca3af" }}>
                    {s}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="px-8 py-24 max-w-4xl mx-auto">
        <p className="text-sm font-mono mb-2" style={{ color: "#a78bfa" }}>{t.contact.label}</p>
        <h2 className="text-3xl font-bold mb-4" style={{ color: "#f1f0ff" }}>{t.contact.heading}</h2>
        <p className="mb-10 text-lg" style={{ color: "#9ca3af" }}>{t.contact.sub}</p>
        <div className="flex flex-col gap-4 max-w-sm">
          {CONTACTS.map((c) => (
            <a key={c.value} href={c.href} target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-4 rounded-xl px-5 py-4 transition-colors group"
              style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}>
              <span className="text-sm w-20 shrink-0" style={{ color: "#6b7280" }}>{c.label[lang]}</span>
              <span className="text-sm font-medium transition-colors" style={{ color: "#a78bfa" }}>{c.value}</span>
            </a>
          ))}
        </div>
        <div className="mt-12">
          <a href={NOTION_LINKS[lang]} target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-opacity hover:opacity-80"
            style={{ background: "rgba(167,139,250,0.1)", border: "1px solid rgba(167,139,250,0.3)", color: "#a78bfa" }}>
            <span>📋</span>
            {lang === "en" ? "View Full Portfolio on Notion" : "Полное портфолио в Notion"}
          </a>
        </div>
        <p className="mt-10 text-sm" style={{ color: "#374151" }}>{t.footer}</p>
      </section>
    </main>
  );
}

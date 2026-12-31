import React from 'react';
import { Helmet } from 'react-helmet-async';
import SeoMeta from '../components/shared/SeoMeta';
import { motion } from 'framer-motion';
import { useLanguage } from '../components/LanguageContext';
import { waLink } from '../data/whatsapp';
import { MessageCircle, Code2, Cpu, Gamepad2, Brain, Globe } from 'lucide-react';
import Avatar from '../components/shared/Avatar';

const T = {
    en: {
        title: 'About Megumi Joy',
        meta: '10+ years building: hardware, simulation, full-stack, AI. The story behind the studio.',
        h1: 'Megumi Joy. 10+ years. From circuit boards to AI systems for business.',
        p1: 'Megumi Joy is the studio, run by the engineer who builds what you buy. No subcontractors, no filler agencies.',
        p2: 'It started with circuit boards and microcontroller firmware. Then training simulators. Today: full-stack systems and AI products for businesses, and game dev when the project calls for it.',
        p3: 'When you hire Megumi Joy, you hire directly the engineer who will do the work. That\'s what changes the outcome.',
        timeline: 'Career',
        t1_period: '7 years',
        t1_title: 'Vision-devices company (name on request)',
        t1_desc: 'Laboratory intern alongside studies, then software and hardware engineer, part-time alongside university. Designed circuit boards, wrote firmware for ATmega microcontrollers, built Linux systems for Raspberry Pi and Orange Pi, made 3D models of camera mounts and holders, assembled devices.',
        t2_period: '2 years',
        t2_title: 'Lead simulation engineer',
        t2_desc: 'Studio for training and industrial simulators. Unity: a driving-test simulator with a city environment in HDRP, custom render pipelines (SRP).',
        t3_period: 'Current',
        t3_title: 'Own studio — Megumi Joy',
        t3_desc: 'Full-stack development, applied AI products and automation for businesses. Built private management and data systems, launched a B2B Logistics Simulator in Godot 4, developed LingoQuest (EdTech with adaptive AI and integrated payments), took Sea Hunter from 3D prototype to physical production, and designed the scalable operating system for Megumi Massage (services sector). Currently developing Voicey (AI assistant) and ABAF (B2B lead generation).',
        stack: 'Technical Stack',
        langs_title: 'Languages',
        langs: 'Ukrainian, Russian (native) · English (C1) · Spanish (A2–B1)',
        cta_headline: 'Sound like the engineer you need?',
        cta_btn: 'Fill in the form',
    },
    es: {
        title: 'Sobre Megumi Joy',
        meta: '10+ años construyendo: hardware, simulación, full-stack, IA. La historia detrás del estudio.',
        h1: 'Megumi Joy. 10+ años. De placas electrónicas a sistemas IA para negocios.',
        p1: 'Megumi Joy es el estudio: lo dirige quien construye lo que tú compras. Sin subcontratas, sin agencias de relleno.',
        p2: 'Empezó con placas electrónicas y firmware para microcontroladores. Después, simuladores de formación. Hoy: sistemas full-stack y productos IA para empresas, y game dev cuando el proyecto lo pide.',
        p3: 'Cuando contratas a Megumi Joy, contratas directamente al ingeniero que hará el trabajo. Eso es lo que cambia el resultado.',
        timeline: 'Trayectoria',
        t1_period: '7 años',
        t1_title: 'Empresa de dispositivos de visión (nombre a petición)',
        t1_desc: 'Becario de laboratorio durante los estudios, después ingeniero de software y hardware a media jornada durante la universidad. Diseño de placas, firmware para microcontroladores ATmega, sistemas Linux para Raspberry Pi y Orange Pi, modelos 3D de soportes para cámaras, montaje de dispositivos.',
        t2_period: '2 años',
        t2_title: 'Ingeniero principal de simulación',
        t2_desc: 'Estudio de simuladores de formación e industriales. Unity: simulador de examen de conducir con una ciudad en HDRP, pipelines de render propios (SRP).',
        t3_period: 'Actual',
        t3_title: 'Estudio propio — Megumi Joy',
        t3_desc: 'Desarrollo full-stack, productos IA y automatización para empresas. Construí sistemas de gestión privados, lancé el Simulador Logístico B2B en Godot 4, desarrollé LingoQuest (EdTech con IA adaptativa y pagos), llevé Sea Hunter del prototipo 3D a producción física, y diseñé el sistema operativo de Megumi Massage. Actualmente: Voicey (asistente IA) y ABAF (generación de leads B2B).',
        stack: 'Stack Técnico',
        langs_title: 'Idiomas',
        langs: 'Ucraniano, ruso (nativo) · Inglés (C1) · Español (A2–B1)',
        cta_headline: '¿Suena como el ingeniero que necesitas?',
        cta_btn: 'Rellenar el formulario',
    },
    ca: {
        title: 'Sobre Megumi Joy',
        meta: '10+ anys construint: hardware, simulació, full-stack, IA. La història darrere de l\'estudi.',
        h1: 'Megumi Joy. 10+ anys. De plaques electròniques a sistemes IA per a negocis.',
        p1: 'Megumi Joy és l\'estudi: el dirigeix qui construeix el que compres. Sense subcontractació.',
        p2: 'Va començar amb plaques electròniques i firmware per a microcontroladors. Després, simuladors de formació. Avui: sistemes full-stack i productes IA per a empreses.',
        p3: 'Quan contractes Megumi Joy, contractes directament l\'enginyer que farà el treball.',
        timeline: 'Trajectòria', t1_period: '7 anys', t1_title: 'Empresa de dispositius de visió (nom a petició)',
        t1_desc: 'Becari de laboratori, després enginyer de software i hardware a mitja jornada. Plaques, firmware ATmega, Linux per a Raspberry Pi i Orange Pi, models 3D de suports de càmera, muntatge.',
        t2_period: '2 anys', t2_title: 'Enginyer principal de simulació',
        t2_desc: 'Estudi de simuladors de formació i industrials. Unity: simulador d\'examen de conduir amb una ciutat en HDRP, pipelines de render propis (SRP).',
        t3_period: 'Actual', t3_title: 'Estudi propi — Megumi Joy',
        t3_desc: 'Full-stack, IA i automatització per a empreses. Voicey (assistent IA) i ABAF (generació de leads B2B).',
        stack: 'Stack Tècnic', langs_title: 'Idiomes', langs: 'Ucraïnès, rus (natiu) · Anglès (C1) · Espanyol (A2–B1)',
        cta_headline: 'Sona com l\'enginyer que necessites?', cta_btn: 'Omplir el formulari',
    },
    ru: {
        title: 'О Megumi Joy',
        meta: '10+ лет разработки: hardware, симуляция, full-stack, ИИ. История за студией.',
        h1: 'Megumi Joy. 10+ лет. От плат до ИИ-систем для бизнеса.',
        p1: 'Megumi Joy — это студия. Ей руководит инженер, который и строит то, что вы покупаете. Без субподрядчиков.',
        p2: 'Сначала платы и прошивки для микроконтроллеров. Потом тренажёры и симуляторы. Сегодня: full-stack системы и ИИ-продукты для бизнеса.',
        p3: 'Когда вы нанимаете Megumi Joy — вы нанимаете инженера, который будет делать работу.',
        timeline: 'Карьера', t1_period: '7 лет', t1_title: 'Компания по устройствам зрения (название по запросу)',
        t1_desc: 'Лаборант параллельно с учёбой, затем инженер по программному и техническому обеспечению на полставки. Платы, прошивки для ATmega, Linux для Raspberry Pi и Orange Pi, 3D-модели креплений для камер, сборка устройств.',
        t2_period: '2 года', t2_title: 'Ведущий инженер симуляций',
        t2_desc: 'Студия учебных и промышленных тренажёров. Unity: симулятор экзамена по вождению с городом на HDRP, свои рендер-пайплайны (SRP).',
        t3_period: 'Сейчас', t3_title: 'Собственная студия — Megumi Joy',
        t3_desc: 'Full-stack, ИИ и автоматизация для бизнеса. Voicey (ИИ ассистент) и ABAF (лидогенерация B2B).',
        stack: 'Технический стек', langs_title: 'Языки', langs: 'Украинский, русский (родные) · Английский (C1) · Испанский (A2–B1)',
        cta_headline: 'Похоже на инженера, который вам нужен?', cta_btn: 'Заполнить форму',
    },
    uk: {
        title: 'Про Megumi Joy',
        meta: '10+ років розробки: hardware, симуляція, full-stack, ШІ. Історія за студією.',
        h1: 'Megumi Joy. 10+ років. Від плат до ШІ-систем для бізнесу.',
        p1: 'Megumi Joy — це студія. Нею керує інженер, який і будує те, що ви купуєте. Без субпідрядників.',
        p2: 'Спочатку плати й прошивки для мікроконтролерів. Потім тренажери й симулятори. Сьогодні: full-stack системи і ШІ-продукти для бізнесу.',
        p3: 'Коли ви наймаєте Megumi Joy — ви наймаєте інженера, який буде робити роботу.',
        timeline: 'Кар\'єра', t1_period: '7 років', t1_title: 'Компанія пристроїв зору (назва на запит)',
        t1_desc: 'Лаборант паралельно з навчанням, потім інженер з програмного та технічного забезпечення на півставки. Плати, прошивки для ATmega, Linux для Raspberry Pi та Orange Pi, 3D-моделі кріплень для камер, складання пристроїв.',
        t2_period: '2 роки', t2_title: 'Провідний інженер симуляцій',
        t2_desc: 'Студія навчальних і промислових тренажерів. Unity: симулятор іспиту з водіння з містом на HDRP, власні рендер-пайплайни (SRP).',
        t3_period: 'Зараз', t3_title: 'Власна студія — Megumi Joy',
        t3_desc: 'Full-stack, ШІ та автоматизація для бізнесу. Voicey (ШІ асистент) та ABAF (лідогенерація B2B).',
        stack: 'Технічний стек', langs_title: 'Мови', langs: 'Українська, російська (рідні) · Англійська (C1) · Іспанська (A2–B1)',
        cta_headline: 'Схоже на інженера, який вам потрібен?', cta_btn: 'Заповнити форму',
    },
};

const STACK = [
    { label: 'Frontend & Web', icon: Code2, tags: ['React', 'Next.js', 'TypeScript', 'WebGL', 'Three.js'] },
    { label: 'Backend & APIs', icon: Brain, tags: ['Python 3.12', 'FastAPI', 'Django', 'gRPC', 'PostgreSQL'] },
    { label: 'Infra', icon: Globe, tags: ['Docker', 'Kubernetes', 'GitLab CI', 'Supabase', 'Caddy'] },
    { label: 'Game / Sim', icon: Gamepad2, tags: ['Godot 4', 'Unity HDRP', 'Blender', 'C#'] },
    { label: 'Hardware / Embedded', icon: Cpu, tags: ['C/C++', 'STM32', 'ESP32', 'Raspberry Pi'] },
    { label: 'AI / ML', icon: Brain, tags: ['Multi-LLM', 'Fine-tuning', 'Operative agents', 'RAG'] },
];

const TIMELINE = ['t1', 't2', 't3'];

const fade = { initial: { opacity: 0, y: 20 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: 0.5 } };

export default function Sobre() {
    const { language } = useLanguage();
    const t = T[language] || T.es;

    return (
        <div data-lobby="default">
            <Helmet>
                <title>{t.title} · Megumi Joy</title>
                <meta name="description" content={t.meta} />
                <meta property="og:type" content="website" />
                <meta property="og:title" content={t.title + ' · Megumi Joy'} />
                <meta property="og:description" content={t.meta} />
                <meta property="og:image" content="/og-sobre.png" />
                <meta property="og:url" content="https://portfolio.voicydroid.com/#/sobre" />
                <meta property="og:site_name" content="Megumi Joy" />
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content={t.title + ' · Megumi Joy'} />
                <meta name="twitter:description" content={t.meta} />
                <meta name="twitter:image" content="/og-sobre.png" />
                <script type="application/ld+json">{JSON.stringify({
                    "@context": "https://schema.org",
                    "@type": "Person",
                    "name": "Megumi Joy",
                    "jobTitle": "Software Engineer & Studio Founder",
                    "worksFor": { "@type": "Organization", "name": "Megumi Joy", "url": "https://portfolio.voicydroid.com/" },
                    "knowsAbout": ["AI systems", "Full-stack development", "Game development", "Industrial simulation", "Embedded systems"],
                    "knowsLanguage": ["Ukrainian", "Russian", "English", "Spanish"],
                })}</script>
            </Helmet>

            {/* Hero */}
            <section className="max-w-4xl mx-auto px-6 pt-24 pb-16">
                <motion.div {...fade}>
                    {/* */}
                    <div className="flex items-center gap-6 mb-8">
                        <Avatar size={80} />
                        <h1 className="text-3xl md:text-5xl font-black text-slate-900 dark:text-white leading-tight">{t.h1}</h1>
                    </div>
                    <div className="space-y-4 text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
                        <p>{t.p1}</p>
                        <p>{t.p2}</p>
                        <p className="font-medium text-slate-700 dark:text-white">{t.p3}</p>
                    </div>
                </motion.div>
            </section>

            {/* Timeline */}
            <section className="max-w-4xl mx-auto px-6 py-16">
                <motion.h2 {...fade} className="section-title mb-12">{t.timeline}</motion.h2>
                <div className="space-y-8">
                    {TIMELINE.map((key, i) => (
                        <motion.div key={key} {...fade} transition={{ delay: i * 0.1, duration: 0.5 }}
                            className="flex gap-6 group">
                            <div className="flex flex-col items-center">
                                <div className="w-3 h-3 rounded-full bg-[rgb(var(--accent-rgb,6,182,212))] mt-1.5 flex-shrink-0" />
                                {i < 2 && <div className="w-px flex-1 bg-slate-200 dark:bg-slate-700 mt-2" />}
                            </div>
                            <div className="pb-8">
                                <span className="text-xs font-bold uppercase tracking-widest text-[rgb(var(--accent-rgb,6,182,212))] mb-1 block">{t[`${key}_period`]}</span>
                                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">{t[`${key}_title`]}</h3>
                                <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">{t[`${key}_desc`]}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Stack */}
            <section className="max-w-4xl mx-auto px-6 py-16 border-t border-slate-200/50 dark:border-slate-700/30">
                <motion.h2 {...fade} className="section-title mb-10">{t.stack}</motion.h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {STACK.map(({ label, icon: Icon, tags }) => (
                        <motion.div key={label} {...fade} className="space-y-3">
                            <div className="flex items-center gap-2 text-sm font-bold text-slate-700 dark:text-slate-300">
                                <Icon size={15} className="text-[rgb(var(--accent-rgb,6,182,212))]" />
                                {label}
                            </div>
                            <div className="flex flex-wrap gap-1.5">
                                {tags.map(tag => (
                                    <span key={tag} className="px-2.5 py-1 rounded-full text-xs bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-200/50 dark:border-slate-700/50">{tag}</span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Languages */}
            <section className="max-w-4xl mx-auto px-6 py-10">
                <motion.div {...fade} className="flex items-center gap-3">
                    <Globe size={16} className="text-[rgb(var(--accent-rgb,6,182,212))] flex-shrink-0" />
                    <span className="text-sm font-bold text-slate-700 dark:text-slate-300">{t.langs_title}:</span>
                    <span className="text-sm text-slate-500 dark:text-slate-400">{t.langs}</span>
                </motion.div>
            </section>

            {/* CTA */}
            <section className="max-w-4xl mx-auto px-6 py-16">
                <motion.div {...fade} className="text-center space-y-6">
                    <h2 className="text-2xl md:text-3xl font-black text-slate-900 dark:text-white">{t.cta_headline}</h2>
                    <a href={waLink('hub')} target="_blank" rel="noreferrer"
                        className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-[#25D366] hover:bg-[#20BD5A] text-white font-bold text-base transition-all hover:scale-105 shadow-lg">
                        <MessageCircle size={18} fill="currentColor" />
                        {t.cta_btn}
                    </a>
                </motion.div>
            </section>
        </div>
    );
}

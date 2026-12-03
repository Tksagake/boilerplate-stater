"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { useTheme } from "next-themes";
import {
  IconArrowUpRight, IconBolt, IconChartBar, IconCheck, IconChevronDown,
  IconMenu2, IconMessageCircle, IconMoon, IconPlayerPlay, IconRoute,
  IconShieldCheck, IconSun, IconUsers, IconWorld, IconX
} from "@tabler/icons-react";

const features = [
  { icon: IconMessageCircle, title: "Has 47 conversations open", body: "Can explain counterpoint, Supabase RLS and the emotional arc of a Kenyan pop song. May still leave your WhatsApp on read while refactoring a sidebar." },
  { icon: IconUsers, title: "Founder of several things", body: "Runs a music school, builds software, organises bootcamps and occasionally remembers that each of these is a full-time job." },
  { icon: IconRoute, title: "A roadmap with roadmaps", body: "Every idea gets a repo, a strategy document, a feature branch and a surprisingly strong opinion about what the sidebar should look like." },
  { icon: IconChartBar, title: "Metrics are mostly vibes", body: "Tracks commits, student progress, musical motifs and how many times a project has been renamed before lunch." },
  { icon: IconBolt, title: "Ships at questionable hours", body: "Powered by Bun, determination and the belief that one more quick fix will definitely not become an architectural decision." },
  { icon: IconShieldCheck, title: "Strong opinions, loosely held", body: "Will reject a green-heavy interface, a fake CEO title and an unnecessary PR. Will also ask for the exact commit SHA." },
];

const principles = [
  { title: "Multidisciplinary by necessity", body: "Music educator, composer, software builder and founder. Specialist in opening a new tab for a new project." },
  { title: "Main means main", body: "Prefers direct commits, clean repositories and deleting branches that have outlived their usefulness." },
  { title: "The details matter", body: "Notices when a button is 2px off, a document format is inconsistent or an F-sharp refuses to behave in G major." },
  { title: "Ambition: unlimited", body: "Sleep: a finite resource. The backlog has never heard of either constraint." },
];

const ecosystem = [
  { name: "GitHub", tag: "Where ideas go to multiply", mark: "GH" },
  { name: "VS Code", tag: "47 tabs. Still looking.", mark: "</>" },
  { name: "Bun", tag: "Fast runtime. Slow decisions.", mark: "B" },
  { name: "Supabase", tag: "RLS: Malcolm's trust issues", mark: "SB" },
  { name: "MuseScore", tag: "One more notation fix", mark: "♪" },
  { name: "Google Drive", tag: "Final_FINAL_v7_revised", mark: "GD" },
  { name: "ChatGPT", tag: "The unpaid project manager", mark: "AI" },
  { name: "Caffeine", tag: "Chief operating fluid", mark: "☕" },
  { name: "Future Malcolm", tag: "Expected to finish everything", mark: "FM" },
  { name: "Sleep", tag: "Last seen: 2023", mark: "Zz" },
];
const teamMembers = [
  { name: "Malcolm Sikolia", role: "Founder, Director & Everything Else", image: "/sikolia/ceo.png", detail: "Sets the direction, starts the projects and occasionally remembers to delegate." },
  { name: "Future Malcolm", role: "Head of Delivery", image: "/sikolia/futureme.png", detail: "Has inherited an ambitious roadmap and would like present Malcolm to stop adding to it." },
  { name: "QA Malcolm", role: "Chief Pixel Inspector", image: "/sikolia/qs.png", detail: "Will notice the 2px misalignment, the broken hover state and the missing loading skeleton." },
  { name: "Sleep", role: "Former Strategic Partner", image: "/sikolia/zzz.png", detail: "Relationship currently on pause. Last seen waiting for one final commit." },
];
const testimonials = [
  { name: "Future Malcolm", handle: "@futuremalcolm", quote: "I have reviewed the roadmap. It is ambitious. I have requested that present Malcolm stop adding things to it." },
  { name: "GitHub", handle: "@github", quote: "Another repository? Of course. Would you like a README, a strategy document and twelve branches with that?" },
  { name: "VS Code", handle: "@vscode", quote: "Malcolm has 47 tabs open. Three are terminals. One is a score editor. Nobody knows what the other 43 are doing." },
  { name: "The Backlog", handle: "@thebacklog", quote: "I would like to be cleared. I have submitted this request several times. It keeps becoming a feature." },
  { name: "The Sidebar", handle: "@thesidebar", quote: "I was moved 2 pixels to the left, then back, then redesigned. I have seen things." },
  { name: "Sleep", handle: "@sleep", quote: "We used to be close. Then he said 'quick fix' at 11:48 PM." },
];


const plans = [
  { name: "The Starter Pack", description: "For people who have just met Malcolm and still think he has free time.", features: ["One ambitious idea", "Three GitHub repositories", "A half-finished Notion-style plan", "Unlimited 'quick questions'"], featured: false },
  { name: "The Multiverse", description: "For those who want the full multidisciplinary experience.", features: ["Vivace and music projects", "Software architecture opinions", "A bootcamp with 42 slides", "At least one rebrand"], featured: true },
  { name: "Enterprise Delusion", description: "For organisations ready to scale the backlog internationally.", features: ["Unlimited side quests", "Priority feature requests", "Custom terminology debates", "A branch deletion ceremony"], featured: false },
];

const faqs = [
  ["So, what exactly does Malcolm do?", "A little bit of music, a little bit of software, a little bit of education, and apparently a little bit of everything else. The LinkedIn headline is doing overtime."],
  ["Is he actually going to finish all these projects?", "The roadmap says yes. The roadmap was written by Malcolm."],
  ["Why does every project need its own repository?", "Because apparently folders were not enough. Also, the repo name has to be right."],
  ["Does he take breaks?", "He once considered it, but then noticed a spacing issue and opened VS Code."],
  ["Can I hire him?", "Possibly. Bring a clear brief, realistic timelines and an appreciation for direct feedback. Do not call him CEO."],
];

function SectionHeading({ eyebrow, title, description }: { eyebrow: string; title: string; description: string }) {
  return <div className="mx-auto mb-14 max-w-2xl text-center"><p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-primary">{eyebrow}</p><h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">{title}</h2><p className="mt-4 text-base leading-7 text-muted-foreground sm:text-lg">{description}</p></div>;
}

export default function MarketingLandingPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);
  const { theme, setTheme } = useTheme();
  const links = [["The lore", "#about"], ["Features", "#features"], ["Team", "#team"], ["Testimonials", "#testimonials"], ["Operating system", "#operating-system"], ["Pricing", "#pricing"], ["FAQ", "#faq"]];

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <main className="min-h-screen overflow-hidden bg-background text-foreground">
      <motion.header className="fixed inset-x-0 top-0 z-50 px-2" initial={false}>
        <nav className="mx-auto w-full">
          <motion.div
            initial={false}
            animate={isScrolled ? {
              maxWidth: "56rem",
              borderRadius: "9999px",
              backgroundColor: "color-mix(in srgb, var(--background) 72%, transparent)",
              borderColor: "var(--border)",
              borderWidth: "1px",
              backdropFilter: "blur(18px)",
              boxShadow: "0 12px 36px rgba(0,0,0,0.09)",
              paddingLeft: "1.5rem",
              paddingRight: "1.5rem",
              paddingTop: "0.15rem",
              paddingBottom: "0.15rem",
              y: 0
            } : {
              maxWidth: "72rem",
              borderRadius: "1rem",
              backgroundColor: "rgba(0,0,0,0)",
              borderColor: "rgba(0,0,0,0)",
              borderWidth: "1px",
              backdropFilter: "blur(0px)",
              boxShadow: "0 0px 0px rgba(0,0,0,0)",
              paddingLeft: "1.5rem",
              paddingRight: "1.5rem",
              paddingTop: "0.15rem",
              paddingBottom: "0.15rem",
              y: 0
            }}
            transition={{ type: "spring", stiffness: 260, damping: 28, mass: 0.8 }}
            className="mx-auto mt-2 border"
          >
            <div className={`relative flex flex-wrap items-center justify-between gap-2 py-2.5 ${isScrolled ? "lg:gap-1" : "lg:gap-4"}`}>
              <div className="flex w-full items-center justify-between lg:w-auto">
                <Link href="/" className={`flex min-w-0 items-center ${isScrolled ? "gap-1.5" : "gap-2.5"}`} aria-label="Malcolm Sikolia home">
                  <motion.span animate={{ rotate: isScrolled ? -4 : 0, scale: isScrolled ? 0.94 : 1 }} transition={{ type: "spring", stiffness: 300, damping: 20 }} className="grid size-9 place-items-center rounded-xl bg-primary text-primary-foreground"><IconMessageCircle size={21} stroke={2.2} /></motion.span>
                  <span className={`whitespace-nowrap font-bold tracking-tight transition-all ${isScrolled ? "text-sm xl:text-base" : "text-lg"}`}>Malcolm Sikolia<span className="text-primary">.</span></span>
                </Link>
                <button onClick={() => setMenuOpen(!menuOpen)} className="grid size-9 place-items-center rounded-full transition hover:bg-muted lg:hidden" aria-label="Toggle navigation">{menuOpen ? <IconX /> : <IconMenu2 />}</button>
              </div>
              <div className="hidden min-w-0 flex-1 justify-center lg:flex"><ul className={`flex items-center ${isScrolled ? "gap-3 xl:gap-4" : "gap-7"}`}>{links.map(([label, href]) => <li key={href}><a href={href} className={`whitespace-nowrap text-muted-foreground transition-colors duration-200 hover:text-foreground ${isScrolled ? "text-[11px] xl:text-xs" : "text-sm"}`}>{isScrolled && label === "Operating system" ? "System" : label}</a></li>)}</ul></div>
              <div className={`hidden shrink-0 items-center lg:flex ${isScrolled ? "gap-0.5" : "gap-2"}`}>
                <button onClick={() => setTheme(theme === "dark" ? "light" : "dark")} aria-label="Toggle colour theme" className={`grid place-items-center rounded-full text-muted-foreground transition hover:bg-muted hover:text-foreground ${isScrolled ? "size-8" : "size-9"}`}>{theme === "dark" ? <IconSun size={19} /> : <IconMoon size={19} />}</button>
                <Link href="/auth/sign-in" className={`rounded-full py-2 font-medium transition hover:bg-muted ${isScrolled ? "px-2.5 text-xs" : "px-4 text-sm"}`}>Log in</Link>
                <Link href="/auth/sign-up" className={`inline-flex items-center gap-1 rounded-full bg-primary py-2 font-semibold text-primary-foreground transition hover:-translate-y-0.5 hover:opacity-90 ${isScrolled ? "px-2.5 text-xs" : "px-4 text-sm"}`}>Get started <IconArrowUpRight size={16} /></Link>
              </div>
            </div>
            <AnimatePresence initial={false}>
              {menuOpen && <motion.div key="mobile-menu" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }} className="overflow-hidden border-t border-border/70 py-4 lg:hidden"><div className="flex flex-col gap-4">{links.map(([label, href]) => <a key={href} href={href} onClick={() => setMenuOpen(false)} className="text-sm text-muted-foreground transition hover:text-foreground">{label}</a>)}<div className="flex items-center gap-4 border-t pt-4"><button onClick={() => setTheme(theme === "dark" ? "light" : "dark")} className="text-sm text-muted-foreground">{theme === "dark" ? "Light mode" : "Dark mode"}</button><Link href="/auth/sign-in" className="text-sm">Log in</Link><Link href="/auth/sign-up" className="text-sm font-semibold text-primary">Create account <IconArrowUpRight className="inline" size={14} /></Link></div></div></motion.div>}
            </AnimatePresence>
          </motion.div>
        </nav>
      </motion.header>

      <section className="relative px-5 pb-20 pt-36 sm:pt-44">
        <div className="pointer-events-none absolute inset-x-0 top-0 -z-0 h-[620px] bg-[radial-gradient(ellipse_at_top,var(--tw-gradient-stops))] from-primary/10 via-background to-background" />
        <motion.div initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .65 }} className="relative mx-auto max-w-5xl text-center">
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-2 text-xs font-semibold tracking-wide text-primary"><span className="size-1.5 rounded-full bg-primary" /> MULTIDISCIPLINARY PROFESSIONAL · PROFESSIONAL OVERCOMMITTER <IconArrowUpRight size={14} /></div>
          <h1 className="mx-auto max-w-4xl text-5xl font-semibold leading-[1.04] tracking-[-0.055em] sm:text-7xl lg:text-[5.5rem]">One man. Twelve tabs. <span className="text-primary">Zero chill.</span></h1>
          <p className="mx-auto mt-7 max-w-2xl text-base leading-7 text-muted-foreground sm:text-xl sm:leading-8">Composer. Educator. Founder. Software builder. Serial starter of ambitious projects. Malcolm Sikolia is proof that having multiple interests is not the same thing as having multiple calendars.</p>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link href="/auth/sign-up" className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-primary px-7 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/20 transition hover:-translate-y-0.5 hover:opacity-90">Meet Malcolm Sikolia <IconArrowUpRight size={17} /></Link>
            <a href="#features" className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-border bg-background px-7 text-sm font-semibold transition hover:bg-muted"><IconPlayerPlay size={17} /> Explore the lore</a>
          </div>
          <motion.div whileHover={{ y: -6, scale: 1.005 }} transition={{ type: "spring", stiffness: 240, damping: 22 }} className="mx-auto mt-16 max-w-5xl rounded-[28px] border border-border/80 bg-card p-2 shadow-2xl shadow-primary/10 transition-shadow duration-300 hover:shadow-primary/20 sm:p-3">
            <div className="overflow-hidden rounded-[20px] border border-border bg-muted/40">
              <div className="flex items-center gap-2 border-b border-border bg-background px-4 py-3"><span className="size-2.5 rounded-full bg-red-400/80" /><span className="size-2.5 rounded-full bg-amber-400/80" /><span className="size-2.5 rounded-full bg-emerald-400/80" /><span className="ml-3 text-xs text-muted-foreground">Malcolm's operating system</span></div>
              <div className="grid min-h-[310px] grid-cols-1 text-left sm:grid-cols-[190px_1fr]">
                <aside className="hidden border-r border-border bg-background p-4 sm:block"><div className="mb-7 flex items-center gap-2 text-xs font-bold"><span className="grid size-6 place-items-center rounded-md bg-primary text-primary-foreground"><IconMessageCircle size={14} /></span> Malcolm Sikolia</div><p className="mb-3 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">Workspace</p>{["Overview","Active tabs","Conversations","Tasks","Reports"].map((v,i)=><div key={v} className={`mb-1 flex items-center gap-2 rounded-lg px-3 py-2 text-xs ${i===0?"bg-primary/10 font-semibold text-primary":"text-muted-foreground"}`}><span className="size-1.5 rounded-full bg-current opacity-70" />{v}</div>)}</aside>
                <div className="p-5 sm:p-7"><div className="flex flex-wrap items-start justify-between gap-3"><div><p className="text-xs text-muted-foreground">Current state of the operation</p><h3 className="mt-1 text-xl font-semibold">Good morning, Malcolm (you are the team)</h3></div><span className="rounded-full border bg-background px-3 py-1.5 text-[10px] text-muted-foreground">Live demonstration of overcommitment</span></div><div className="mt-6 grid gap-3 sm:grid-cols-3">{[["Open projects","24","+12% this week"],["Customers","1,284","Across your workspace"],["Unfinished ideas","08","Needs attention"]].map(([a,b,c])=><motion.div key={a} whileHover={{ y: -4 }} className="rounded-xl border bg-background p-4 transition-colors hover:border-primary/40"><p className="text-xs text-muted-foreground">{a}</p><p className="mt-2 text-2xl font-semibold tracking-tight">{b}</p><p className="mt-1 text-[10px] text-muted-foreground">{c}</p></motion.div>)}</div><div className="mt-4 rounded-xl border bg-background p-4"><div className="mb-4 flex items-center justify-between"><p className="text-xs font-semibold">Recent questionable decisions</p><span className="text-[10px] text-primary">View all</span></div>{[["New project announced","Assigned to Future Malcolm"],["Added to the backlog","Next step added to customer record"],["Renamed the repository again","Contact information was refreshed"]].map(([a,b],i)=><div key={a} className="flex items-center gap-3 border-t py-3 first:border-0"><span className="grid size-8 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary"><IconMessageCircle size={15} /></span><div className="min-w-0"><p className="text-xs font-medium">{a}</p><p className="mt-0.5 truncate text-[10px] text-muted-foreground">{b}</p></div><span className="ml-auto text-[10px] text-muted-foreground">{["2m","18m","1h"][i]}</span></div>)}</div></div>
              </div>
            </div>
          </motion.div>
          <p className="mt-5 text-xs text-muted-foreground">A highly scientific illustration · Numbers are made up, the chaos is not</p>
        </motion.div>
      </section>

      <section aria-label="Technology ecosystem" className="relative overflow-hidden pb-14 pt-8 sm:pb-20">
        <div className="mx-auto max-w-6xl px-5 text-center">
          <p className="mb-2 text-sm font-semibold text-foreground">The actual tech stack (plus a few coping mechanisms)</p>
          <p className="mb-8 text-xs text-muted-foreground">No corporate endorsements. Just the things keeping this operation vaguely operational.</p>
          <div className="relative overflow-hidden">
            <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-background to-transparent sm:w-28" />
            <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-background to-transparent sm:w-28" />
            <div className="logo-marquee flex w-max items-center gap-4 py-2 hover:[animation-play-state:paused]">{[...ecosystem, ...ecosystem].map((item, index) => <div key={index} className="group flex h-[76px] w-56 shrink-0 flex-col justify-center gap-1 rounded-xl border border-border/70 bg-card/60 px-5 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:bg-card hover:shadow-lg hover:shadow-primary/5"><div className="flex items-center gap-3"><span className="grid size-8 shrink-0 place-items-center rounded-lg bg-primary/10 text-xs font-black tracking-tight text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">{item.mark}</span><span className="whitespace-nowrap text-sm font-bold tracking-tight">{item.name}</span></div><span className="pl-11 text-[11px] text-muted-foreground">{item.tag}</span></div>)}</div>
          </div>
        </div>
      </section>

      <section id="about" className="border-y border-border/70 bg-muted/25 px-5 py-12"><div className="mx-auto grid max-w-6xl gap-8 text-center sm:grid-cols-3 sm:text-left"><div className="flex items-center justify-center gap-3 sm:justify-start"><IconWorld className="text-primary" size={23} /><div><p className="text-sm font-semibold">One hundred directions</p><p className="text-xs text-muted-foreground">Somewhere in 19 browser tabs</p></div></div><div className="flex items-center justify-center gap-3 sm:justify-start"><IconUsers className="text-primary" size={23} /><div><p className="text-sm font-semibold">A team of one (send help)</p><p className="text-xs text-muted-foreground">Malcolm owns everything</p></div></div><div className="flex items-center justify-center gap-3 sm:justify-start"><IconChartBar className="text-primary" size={23} /><div><p className="text-sm font-semibold">Optimism in dashboard form</p><p className="text-xs text-muted-foreground">See what needs attention</p></div></div></div></section>

      <section id="features" className="px-5 py-24 sm:py-32"><div className="mx-auto max-w-7xl"><SectionHeading eyebrow="The many side quests" title="Less sleep. More repositories." description="A small sample of the many talents, habits and questionable decisions that make up this particular multidisciplinary operation." /><div className="grid overflow-hidden rounded-3xl border border-border md:grid-cols-2 lg:grid-cols-3">{features.map((feature,i)=><motion.article key={feature.title} initial={{opacity:0,y:35}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:0.25}} transition={{duration:.55,delay:i*.09,ease:[.22,1,.36,1]}} className={"group/feature relative flex min-h-64 flex-col border-border px-8 py-10 transition-colors duration-300 hover:bg-muted/35 " + (i%3!==2?"lg:border-r ":"") + (i<3?"lg:border-b":"")}><div className={"pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover/feature:opacity-100 " + (i<3?"bg-gradient-to-t from-primary/10 to-transparent":"bg-gradient-to-b from-primary/10 to-transparent")} /><span className="relative z-10 mb-7 grid size-11 place-items-center rounded-xl border border-primary/15 bg-primary/5 text-primary transition duration-300 group-hover/feature:scale-110 group-hover/feature:bg-primary group-hover/feature:text-primary-foreground"><feature.icon size={22} stroke={1.8} /></span><h3 className="relative z-10 text-lg font-semibold tracking-tight transition-transform duration-300 group-hover/feature:translate-x-1">{feature.title}</h3><p className="relative z-10 mt-3 max-w-xs text-sm leading-6 text-muted-foreground">{feature.body}</p><span className="absolute bottom-0 left-0 h-0.5 w-0 bg-primary transition-all duration-500 group-hover/feature:w-full" /></motion.article>)}</div></div></section>

      <section className="bg-foreground px-5 py-24 text-background sm:py-28"><div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-[.9fr_1.1fr]"><div><p className="mb-3 text-xs font-semibold uppercase tracking-[.22em] text-primary-foreground/60">A better rhythm</p><h2 className="text-3xl font-semibold tracking-tight sm:text-5xl">He could have picked one thing. He did not.</h2><p className="mt-5 max-w-lg text-sm leading-7 text-background/65 sm:text-base">From music notation to database schemas, Malcolm likes turning complicated things into systems. Then he starts another system.</p><Link href="/auth/sign-up" className="mt-8 inline-flex items-center gap-2 rounded-full bg-background px-6 py-3 text-sm font-semibold text-foreground transition hover:opacity-90">Get started <IconArrowUpRight size={16} /></Link></div><div className="grid gap-3 sm:grid-cols-2"><div className="rounded-2xl border border-background/15 bg-background/5 p-6 sm:translate-y-8"><IconMessageCircle className="mb-8 text-background/70" size={25}/><p className="text-2xl font-semibold">Context</p><p className="mt-2 text-sm leading-6 text-background/60">The conversation and customer details stay connected.</p></div><div className="rounded-2xl border border-background/15 bg-background/5 p-6"><IconRoute className="mb-8 text-background/70" size={25}/><p className="text-2xl font-semibold">Continuity</p><p className="mt-2 text-sm leading-6 text-background/60">Make the next step easier to see and own.</p></div></div></div></section>

      <section id="operating-system" className="px-5 py-24 sm:py-32">
        <div className="mx-auto max-w-7xl">
          <SectionHeading eyebrow="The Malcolm operating system" title="Somehow, it all connects." description="There is a method to the madness. We are still waiting for the documentation." />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{principles.map((item,i)=><motion.article key={item.title} initial={{opacity:0,y:25}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.3}} transition={{duration:.5,delay:i*.1}} whileHover={{y:-8}} className="group relative overflow-hidden rounded-2xl border bg-card p-6 transition-shadow duration-300 hover:shadow-xl hover:shadow-primary/10"><div className="pointer-events-none absolute -right-10 -top-10 size-32 rounded-full bg-primary/10 blur-2xl transition-transform duration-500 group-hover:scale-150" /><span className="relative mb-7 grid size-10 place-items-center rounded-xl bg-primary/10 text-primary transition duration-300 group-hover:rotate-[-8deg] group-hover:scale-110"><IconCheck size={19}/></span><h3 className="relative text-base font-semibold">{item.title}</h3><p className="relative mt-3 text-sm leading-6 text-muted-foreground">{item.body}</p><span className="absolute bottom-0 left-0 h-1 w-0 bg-primary transition-all duration-500 group-hover:w-full" /></motion.article>)}</div>
        </div>
      </section>

      <section id="team" className="bg-muted/25 px-5 py-24 sm:py-32">
        <div className="mx-auto max-w-7xl">
          <SectionHeading eyebrow="The people behind the operation" title="Meet our Amazing team." description="A lean, highly specialised team. Some members are more theoretical than others." />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{teamMembers.map((member,i)=><motion.article key={member.name} initial={{opacity:0,y:30}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.25}} transition={{duration:.55,delay:i*.12}} whileHover={{y:-8}} className="group rounded-2xl border bg-card p-6 text-center shadow-sm transition-all duration-300 hover:shadow-xl hover:shadow-primary/10"><div className="relative mx-auto mb-5 size-28 overflow-hidden rounded-full border-4 border-background bg-muted shadow-inner transition-transform duration-500 group-hover:rotate-3 group-hover:scale-105"><Image src={member.image} alt={member.name} fill sizes="112px" className="object-cover" /></div><h3 className="text-lg font-bold tracking-tight">{member.name}</h3><p className="mt-1 text-xs font-semibold uppercase tracking-wide text-primary">{member.role}</p><p className="mt-4 text-sm leading-6 text-muted-foreground">{member.detail}</p></motion.article>)}</div>
          <p className="mt-8 text-center text-xs text-muted-foreground">Team size: technically four. Payroll department: still investigating.</p>
        </div>
      </section>

      <section id="testimonials" className="overflow-hidden px-5 py-24 sm:py-32">
        <div className="mx-auto max-w-7xl">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.5 }} transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}>
            <SectionHeading eyebrow="Independent feedback (allegedly)" title="What our customers say." description="A collection of observations from the people, platforms and future versions of Malcolm most affected by his decisions." />
            <p className="mb-8 text-center text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">Fictional testimonials. Uncomfortably familiar patterns.</p>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}>
          <div className="relative flex w-full flex-col items-center justify-center gap-2 overflow-hidden">
            <div className="group flex w-full gap-8 overflow-hidden p-2 [--duration:34s] [--gap:2rem]">
              {[0,1,2,3].map((copy) => <div key={copy} className="malcolm-marquee-track flex shrink-0 justify-around gap-8" aria-hidden={copy>0}>
                {testimonials.slice(0,3).map((item,i)=><motion.figure key={item.handle + copy} whileHover={{ y: -5, scale: 1.015 }} transition={{ type: "spring", stiffness: 280, damping: 22 }} className="relative h-full w-[min(78vw,340px)] shrink-0 cursor-pointer overflow-hidden rounded-xl border border-border/80 bg-muted/40 p-5 shadow-sm transition-colors hover:border-primary/40 hover:bg-card">
                  <div className="flex flex-row items-center gap-3"><div className="grid size-12 shrink-0 place-items-center rounded-full bg-primary/10 text-sm font-bold text-primary">{item.name.split(" ").map(n=>n[0]).join("").slice(0,2)}</div><div className="min-w-0"><figcaption className="truncate text-sm font-semibold">{item.name}</figcaption><p className="text-xs text-muted-foreground">{item.handle}</p></div><span className="ml-auto text-primary">✳</span></div>
                  <blockquote className="mt-3 text-sm leading-6 text-muted-foreground">“{item.quote}”</blockquote>
                </motion.figure>)}
              </div>)}
            </div>
            <div className="group flex w-full gap-8 overflow-hidden p-2 [--duration:39s] [--gap:2rem]">
              {[0,1,2,3].map((copy) => <div key={copy} className="malcolm-marquee-track-reverse flex shrink-0 justify-around gap-8" aria-hidden={copy>0}>
                {testimonials.slice(3).map((item,i)=><motion.figure key={item.handle + copy} whileHover={{ y: -5, scale: 1.015 }} transition={{ type: "spring", stiffness: 280, damping: 22 }} className="relative h-full w-[min(78vw,340px)] shrink-0 cursor-pointer overflow-hidden rounded-xl border border-border/80 bg-muted/40 p-5 shadow-sm transition-colors hover:border-primary/40 hover:bg-card">
                  <div className="flex flex-row items-center gap-3"><div className="grid size-12 shrink-0 place-items-center rounded-full bg-primary/10 text-sm font-bold text-primary">{item.name.split(" ").map(n=>n[0]).join("").slice(0,2)}</div><div className="min-w-0"><figcaption className="truncate text-sm font-semibold">{item.name}</figcaption><p className="text-xs text-muted-foreground">{item.handle}</p></div><span className="ml-auto text-primary">✳</span></div>
                  <blockquote className="mt-3 text-sm leading-6 text-muted-foreground">“{item.quote}”</blockquote>
                </motion.figure>)}
              </div>)}
            </div>
            <div className="from-background pointer-events-none absolute inset-y-0 left-0 z-10 w-1/4 bg-gradient-to-r" />
            <div className="from-background pointer-events-none absolute inset-y-0 right-0 z-10 w-1/4 bg-gradient-to-l" />
          </div>
          </motion.div>
        </div>
      </section>

      <section id="pricing" className="bg-muted/30 px-5 py-24 sm:py-32"><div className="mx-auto max-w-7xl"><SectionHeading eyebrow="Pricing the personality" title="Three plans. None include a guaranteed bedtime." description="Prices are confidential because even Malcolm has not figured out what this should cost. Payment accepted in coffee, clean commits and patience."/><div className="grid gap-4 lg:grid-cols-3">{plans.map(plan=><article key={plan.name} className={`relative flex flex-col rounded-2xl border p-7 ${plan.featured?"border-primary bg-background shadow-xl shadow-primary/10":"bg-card"}`}>{plan.featured&&<span className="absolute right-5 top-5 rounded-full bg-primary px-3 py-1 text-[10px] font-semibold text-primary-foreground">POPULAR</span>}<h3 className="text-xl font-semibold">{plan.name}</h3><p className="mt-2 min-h-12 text-sm leading-6 text-muted-foreground">{plan.description}</p><p className="mt-6 text-3xl font-semibold tracking-tight">Let's negotiate</p><p className="mt-1 text-xs text-muted-foreground">Subject to scope creep</p><Link href="/auth/sign-up" className={`mt-6 inline-flex h-11 items-center justify-center gap-2 rounded-full text-sm font-semibold transition ${plan.featured?"bg-primary text-primary-foreground hover:opacity-90":"border bg-background hover:bg-muted"}`}>Choose your adventure <IconArrowUpRight size={16}/></Link><div className="my-6 border-t"/><p className="mb-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Included in the chaos</p><ul className="space-y-3">{plan.features.map(item=><li key={item} className="flex gap-2 text-sm"><IconCheck className="shrink-0 text-primary" size={17}/>{item}</li>)}</ul></article>)}</div></div></section>

      <section id="faq" className="px-5 py-24 sm:py-32"><div className="mx-auto max-w-3xl"><SectionHeading eyebrow="Frequently questioned decisions" title="Frequently asked questions" description="Answers may lead to more questions. This is normal."/><div className="divide-y rounded-2xl border px-6">{faqs.map(([question,answer],i)=><div key={question}><button onClick={()=>setOpenFaq(openFaq===i?-1:i)} className="flex w-full items-center justify-between gap-5 py-5 text-left text-sm font-semibold"><span>{question}</span><IconChevronDown size={18} className={`shrink-0 text-muted-foreground transition ${openFaq===i?"rotate-180":""}`}/></button>{openFaq===i&&<p className="max-w-2xl pb-5 pr-8 text-sm leading-6 text-muted-foreground">{answer}</p>}</div>)}</div></div></section>

      <section className="px-5 pb-24"><div className="mx-auto max-w-6xl overflow-hidden rounded-[28px] bg-primary px-7 py-14 text-center text-primary-foreground sm:px-12 sm:py-20"><p className="text-xs font-semibold uppercase tracking-[.22em] opacity-70">Bring the side quests together</p><h2 className="mx-auto mt-4 max-w-3xl text-3xl font-semibold tracking-tight sm:text-5xl">Make space. He will fill it with another project.</h2><p className="mx-auto mt-5 max-w-xl text-sm leading-6 opacity-75 sm:text-base">A multidisciplinary life, held together by GitHub, music and an unreasonable number of plans.</p><Link href="/auth/sign-up" className="mt-8 inline-flex h-12 items-center gap-2 rounded-full bg-background px-7 text-sm font-semibold text-foreground transition hover:-translate-y-0.5">Enter the multiverse <IconArrowUpRight size={17}/></Link></div></section>

      <footer className="border-t px-5 py-12"><div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 sm:flex-row sm:items-center"><div><Link href="/" className="text-lg font-bold tracking-tight">Malcolm Sikolia<span className="text-primary">.</span></Link><p className="mt-2 max-w-sm text-xs leading-5 text-muted-foreground">A multidisciplinary professional portfolio. Part music, part software, part ambition, part open tabs.</p></div><div className="flex flex-wrap gap-x-6 gap-y-3 text-xs text-muted-foreground"><a href="#features" className="hover:text-foreground">Features</a><a href="#team" className="hover:text-foreground">Team</a><a href="#testimonials" className="hover:text-foreground">Testimonials</a><a href="#operating-system" className="hover:text-foreground">Operating system</a><a href="#pricing" className="hover:text-foreground">Pricing</a><a href="#faq" className="hover:text-foreground">FAQ</a><Link href="/auth/sign-in" className="hover:text-foreground">Log in</Link><Link href="/auth/sign-up" className="hover:text-foreground">Sign up</Link></div><p className="text-xs text-muted-foreground">© {new Date().getFullYear()} Malcolm Sikolia. Proceed with caution.</p></div></footer>
    </main>
  );
}

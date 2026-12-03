"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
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
  const [openFaq, setOpenFaq] = useState(0);
  const { theme, setTheme } = useTheme();
  const links = [["The lore", "#about"], ["Features", "#features"], ["Pricing", "#pricing"], ["FAQ", "#faq"]];

  return (
    <main className="min-h-screen overflow-hidden bg-background text-foreground">
      <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3">
        <nav className="mx-auto flex max-w-7xl items-center justify-between rounded-2xl border border-border/70 bg-background/85 px-4 py-3 shadow-sm backdrop-blur-xl sm:px-6">
          <Link href="/" className="flex items-center gap-2.5" aria-label="Malcolm Sikolia home">
            <span className="grid size-9 place-items-center rounded-xl bg-primary text-primary-foreground"><IconMessageCircle size={21} stroke={2.2} /></span>
            <span className="text-lg font-bold tracking-tight">Malcolm Sikolia<span className="text-primary">.</span></span>
          </Link>
          <div className="hidden items-center gap-8 md:flex">{links.map(([label, href]) => <a key={href} href={href} className="text-sm text-muted-foreground transition hover:text-foreground">{label}</a>)}</div>
          <div className="hidden items-center gap-2 md:flex">
            <button onClick={() => setTheme(theme === "dark" ? "light" : "dark")} aria-label="Toggle colour theme" className="grid size-9 place-items-center rounded-full text-muted-foreground transition hover:bg-muted hover:text-foreground">{theme === "dark" ? <IconSun size={19} /> : <IconMoon size={19} />}</button>
            <Link href="/auth/sign-in" className="rounded-full px-4 py-2 text-sm font-medium transition hover:bg-muted">Log in</Link>
            <Link href="/auth/sign-up" className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition hover:opacity-90">Get started <IconArrowUpRight size={16} /></Link>
          </div>
          <button onClick={() => setMenuOpen(!menuOpen)} className="grid size-9 place-items-center rounded-lg hover:bg-muted md:hidden" aria-label="Toggle navigation">{menuOpen ? <IconX /> : <IconMenu2 />}</button>
        </nav>
        {menuOpen && <div className="mx-auto mt-2 max-w-7xl rounded-2xl border bg-background p-5 shadow-xl md:hidden"><div className="flex flex-col gap-4">{links.map(([label, href]) => <a key={href} href={href} onClick={() => setMenuOpen(false)} className="text-sm text-muted-foreground">{label}</a>)}<div className="flex gap-3 border-t pt-4"><Link href="/auth/sign-in" className="text-sm">Log in</Link><Link href="/auth/sign-up" className="text-sm font-semibold text-primary">Create account <IconArrowUpRight className="inline" size={14} /></Link></div></div></div>}
      </header>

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
          <div className="mx-auto mt-16 max-w-5xl rounded-[28px] border border-border/80 bg-card p-2 shadow-2xl shadow-primary/10 sm:p-3">
            <div className="overflow-hidden rounded-[20px] border border-border bg-muted/40">
              <div className="flex items-center gap-2 border-b border-border bg-background px-4 py-3"><span className="size-2.5 rounded-full bg-red-400/80" /><span className="size-2.5 rounded-full bg-amber-400/80" /><span className="size-2.5 rounded-full bg-emerald-400/80" /><span className="ml-3 text-xs text-muted-foreground">Malcolm's operating system</span></div>
              <div className="grid min-h-[310px] grid-cols-1 text-left sm:grid-cols-[190px_1fr]">
                <aside className="hidden border-r border-border bg-background p-4 sm:block"><div className="mb-7 flex items-center gap-2 text-xs font-bold"><span className="grid size-6 place-items-center rounded-md bg-primary text-primary-foreground"><IconMessageCircle size={14} /></span> Malcolm Sikolia</div><p className="mb-3 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">Workspace</p>{["Overview","Active tabs","Conversations","Tasks","Reports"].map((v,i)=><div key={v} className={`mb-1 flex items-center gap-2 rounded-lg px-3 py-2 text-xs ${i===0?"bg-primary/10 font-semibold text-primary":"text-muted-foreground"}`}><span className="size-1.5 rounded-full bg-current opacity-70" />{v}</div>)}</aside>
                <div className="p-5 sm:p-7"><div className="flex flex-wrap items-start justify-between gap-3"><div><p className="text-xs text-muted-foreground">Current state of the operation</p><h3 className="mt-1 text-xl font-semibold">Good morning, Malcolm (you are the team)</h3></div><span className="rounded-full border bg-background px-3 py-1.5 text-[10px] text-muted-foreground">Live demonstration of overcommitment</span></div><div className="mt-6 grid gap-3 sm:grid-cols-3">{[["Open projects","24","+12% this week"],["Customers","1,284","Across your workspace"],["Unfinished ideas","08","Needs attention"]].map(([a,b,c])=><div key={a} className="rounded-xl border bg-background p-4"><p className="text-xs text-muted-foreground">{a}</p><p className="mt-2 text-2xl font-semibold tracking-tight">{b}</p><p className="mt-1 text-[10px] text-muted-foreground">{c}</p></div>)}</div><div className="mt-4 rounded-xl border bg-background p-4"><div className="mb-4 flex items-center justify-between"><p className="text-xs font-semibold">Recent questionable decisions</p><span className="text-[10px] text-primary">View all</span></div>{[["New project announced","Assigned to Future Malcolm"],["Added to the backlog","Next step added to customer record"],["Renamed the repository again","Contact information was refreshed"]].map(([a,b],i)=><div key={a} className="flex items-center gap-3 border-t py-3 first:border-0"><span className="grid size-8 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary"><IconMessageCircle size={15} /></span><div className="min-w-0"><p className="text-xs font-medium">{a}</p><p className="mt-0.5 truncate text-[10px] text-muted-foreground">{b}</p></div><span className="ml-auto text-[10px] text-muted-foreground">{["2m","18m","1h"][i]}</span></div>)}</div></div>
              </div>
            </div>
          </div>
          <p className="mt-5 text-xs text-muted-foreground">A highly scientific illustration · Numbers are made up, the chaos is not</p>
        </motion.div>
      </section>

      <section id="about" className="border-y border-border/70 bg-muted/25 px-5 py-12"><div className="mx-auto grid max-w-6xl gap-8 text-center sm:grid-cols-3 sm:text-left"><div className="flex items-center justify-center gap-3 sm:justify-start"><IconWorld className="text-primary" size={23} /><div><p className="text-sm font-semibold">One hundred directions</p><p className="text-xs text-muted-foreground">Somewhere in 19 browser tabs</p></div></div><div className="flex items-center justify-center gap-3 sm:justify-start"><IconUsers className="text-primary" size={23} /><div><p className="text-sm font-semibold">A team of one (send help)</p><p className="text-xs text-muted-foreground">Malcolm owns everything</p></div></div><div className="flex items-center justify-center gap-3 sm:justify-start"><IconChartBar className="text-primary" size={23} /><div><p className="text-sm font-semibold">Optimism in dashboard form</p><p className="text-xs text-muted-foreground">See what needs attention</p></div></div></div></section>

      <section id="features" className="px-5 py-24 sm:py-32"><div className="mx-auto max-w-7xl"><SectionHeading eyebrow="The many side quests" title="Less sleep. More repositories." description="A small sample of the many talents, habits and questionable decisions that make up this particular multidisciplinary operation." /><div className="grid gap-px overflow-hidden rounded-3xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">{features.map((feature,i)=><motion.article key={feature.title} initial={{opacity:0,y:18}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*.06}} className="group bg-background p-8 transition hover:bg-muted/40 sm:p-9"><span className="mb-7 grid size-11 place-items-center rounded-xl border border-primary/15 bg-primary/5 text-primary transition group-hover:scale-105"><feature.icon size={22} stroke={1.8} /></span><h3 className="text-lg font-semibold tracking-tight">{feature.title}</h3><p className="mt-3 text-sm leading-6 text-muted-foreground">{feature.body}</p></motion.article>)}</div></div></section>

      <section className="bg-foreground px-5 py-24 text-background sm:py-28"><div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-[.9fr_1.1fr]"><div><p className="mb-3 text-xs font-semibold uppercase tracking-[.22em] text-primary-foreground/60">A better rhythm</p><h2 className="text-3xl font-semibold tracking-tight sm:text-5xl">He could have picked one thing. He did not.</h2><p className="mt-5 max-w-lg text-sm leading-7 text-background/65 sm:text-base">From music notation to database schemas, Malcolm likes turning complicated things into systems. Then he starts another system.</p><Link href="/auth/sign-up" className="mt-8 inline-flex items-center gap-2 rounded-full bg-background px-6 py-3 text-sm font-semibold text-foreground transition hover:opacity-90">Get started <IconArrowUpRight size={16} /></Link></div><div className="grid gap-3 sm:grid-cols-2"><div className="rounded-2xl border border-background/15 bg-background/5 p-6 sm:translate-y-8"><IconMessageCircle className="mb-8 text-background/70" size={25}/><p className="text-2xl font-semibold">Context</p><p className="mt-2 text-sm leading-6 text-background/60">The conversation and customer details stay connected.</p></div><div className="rounded-2xl border border-background/15 bg-background/5 p-6"><IconRoute className="mb-8 text-background/70" size={25}/><p className="text-2xl font-semibold">Continuity</p><p className="mt-2 text-sm leading-6 text-background/60">Make the next step easier to see and own.</p></div></div></div></section>

      <section id="testimonials" className="px-5 py-24 sm:py-32"><div className="mx-auto max-w-7xl"><SectionHeading eyebrow="The Malcolm operating system" title="Somehow, it all connects." description="There is a method to the madness. We are still waiting for the documentation."/><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{principles.map((item)=><article key={item.title} className="rounded-2xl border bg-card p-6"><span className="mb-7 grid size-10 place-items-center rounded-xl bg-primary/10 text-primary"><IconCheck size={19}/></span><h3 className="text-base font-semibold">{item.title}</h3><p className="mt-3 text-sm leading-6 text-muted-foreground">{item.body}</p></article>)}</div></div></section>

      <section id="pricing" className="bg-muted/30 px-5 py-24 sm:py-32"><div className="mx-auto max-w-7xl"><SectionHeading eyebrow="Pricing the personality" title="Three plans. None include a guaranteed bedtime." description="Prices are confidential because even Malcolm has not figured out what this should cost. Payment accepted in coffee, clean commits and patience."/><div className="grid gap-4 lg:grid-cols-3">{plans.map(plan=><article key={plan.name} className={`relative flex flex-col rounded-2xl border p-7 ${plan.featured?"border-primary bg-background shadow-xl shadow-primary/10":"bg-card"}`}>{plan.featured&&<span className="absolute right-5 top-5 rounded-full bg-primary px-3 py-1 text-[10px] font-semibold text-primary-foreground">POPULAR</span>}<h3 className="text-xl font-semibold">{plan.name}</h3><p className="mt-2 min-h-12 text-sm leading-6 text-muted-foreground">{plan.description}</p><p className="mt-6 text-3xl font-semibold tracking-tight">Let's negotiate</p><p className="mt-1 text-xs text-muted-foreground">Subject to scope creep</p><Link href="/auth/sign-up" className={`mt-6 inline-flex h-11 items-center justify-center gap-2 rounded-full text-sm font-semibold transition ${plan.featured?"bg-primary text-primary-foreground hover:opacity-90":"border bg-background hover:bg-muted"}`}>Choose your adventure <IconArrowUpRight size={16}/></Link><div className="my-6 border-t"/><p className="mb-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Included in the chaos</p><ul className="space-y-3">{plan.features.map(item=><li key={item} className="flex gap-2 text-sm"><IconCheck className="shrink-0 text-primary" size={17}/>{item}</li>)}</ul></article>)}</div></div></section>

      <section id="faq" className="px-5 py-24 sm:py-32"><div className="mx-auto max-w-3xl"><SectionHeading eyebrow="Frequently questioned decisions" title="Frequently asked questions" description="Answers may lead to more questions. This is normal."/><div className="divide-y rounded-2xl border px-6">{faqs.map(([question,answer],i)=><div key={question}><button onClick={()=>setOpenFaq(openFaq===i?-1:i)} className="flex w-full items-center justify-between gap-5 py-5 text-left text-sm font-semibold"><span>{question}</span><IconChevronDown size={18} className={`shrink-0 text-muted-foreground transition ${openFaq===i?"rotate-180":""}`}/></button>{openFaq===i&&<p className="max-w-2xl pb-5 pr-8 text-sm leading-6 text-muted-foreground">{answer}</p>}</div>)}</div></div></section>

      <section className="px-5 pb-24"><div className="mx-auto max-w-6xl overflow-hidden rounded-[28px] bg-primary px-7 py-14 text-center text-primary-foreground sm:px-12 sm:py-20"><p className="text-xs font-semibold uppercase tracking-[.22em] opacity-70">Bring the side quests together</p><h2 className="mx-auto mt-4 max-w-3xl text-3xl font-semibold tracking-tight sm:text-5xl">Make space. He will fill it with another project.</h2><p className="mx-auto mt-5 max-w-xl text-sm leading-6 opacity-75 sm:text-base">A multidisciplinary life, held together by GitHub, music and an unreasonable number of plans.</p><Link href="/auth/sign-up" className="mt-8 inline-flex h-12 items-center gap-2 rounded-full bg-background px-7 text-sm font-semibold text-foreground transition hover:-translate-y-0.5">Enter the multiverse <IconArrowUpRight size={17}/></Link></div></section>

      <footer className="border-t px-5 py-12"><div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 sm:flex-row sm:items-center"><div><Link href="/" className="text-lg font-bold tracking-tight">Malcolm Sikolia<span className="text-primary">.</span></Link><p className="mt-2 max-w-sm text-xs leading-5 text-muted-foreground">A multidisciplinary professional portfolio. Part music, part software, part ambition, part open tabs.</p></div><div className="flex flex-wrap gap-x-6 gap-y-3 text-xs text-muted-foreground"><a href="#features" className="hover:text-foreground">Features</a><a href="#pricing" className="hover:text-foreground">Pricing</a><a href="#faq" className="hover:text-foreground">FAQ</a><Link href="/auth/sign-in" className="hover:text-foreground">Log in</Link><Link href="/auth/sign-up" className="hover:text-foreground">Sign up</Link></div><p className="text-xs text-muted-foreground">© {new Date().getFullYear()} Malcolm Sikolia. Proceed with caution.</p></div></footer>
    </main>
  );
}

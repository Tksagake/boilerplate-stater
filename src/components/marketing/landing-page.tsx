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
  { icon: IconMessageCircle, title: "One place for every conversation", body: "Bring customer conversations into a shared workspace so your team can respond with context and consistency." },
  { icon: IconUsers, title: "A clearer view of every customer", body: "Keep customer details, notes and interactions together. Give your team the context they need before every conversation." },
  { icon: IconRoute, title: "Follow-ups that actually happen", body: "Make ownership visible, keep next steps clear and reduce the chances of important customer requests falling through the cracks." },
  { icon: IconChartBar, title: "Understand what is moving", body: "See the work in progress, spot bottlenecks and make better decisions with a more organised view of your customer operations." },
  { icon: IconBolt, title: "Workflows that fit your team", body: "Shape the way you organise work around your processes instead of forcing your team into a rigid system." },
  { icon: IconShieldCheck, title: "Built around responsible access", body: "Keep information organised and make access decisions deliberately as your team and operations grow." },
];

const reviews = [
  { name: "Customer teams", role: "Shared workspace", quote: "A calmer way to keep customer conversations, context and next steps in one place." },
  { name: "Growing businesses", role: "Team coordination", quote: "Give everyone a clearer picture of what needs attention and who owns the next action." },
  { name: "Operations leads", role: "Visibility", quote: "Spend less time chasing updates and more time improving the customer experience." },
  { name: "Service teams", role: "Customer experience", quote: "Make every hand-off more informed with the history and details close at hand." },
];

const plans = [
  { name: "Starter", description: "A clean starting point for organising customer work.", features: ["Customer workspace", "Shared activity history", "Core team workflows", "Getting-started guidance"], featured: false },
  { name: "Team", description: "For teams coordinating customer relationships every day.", features: ["Everything in Starter", "Team collaboration", "Workflow configuration", "Operational visibility"], featured: true },
  { name: "Business", description: "For organisations with more advanced requirements.", features: ["Everything in Team", "Advanced configuration", "Expanded team controls", "Dedicated onboarding discussion"], featured: false },
];

const faqs = [
  ["What is SemaDesk?", "SemaDesk is a customer operations workspace concept designed to help teams organise customer information, conversations and follow-ups."],
  ["Who is SemaDesk for?", "It is being built for teams that need a more structured way to manage customer relationships and day-to-day service work."],
  ["Can we tailor it to our workflow?", "The product is being developed with configurable workflows in mind. Specific integrations and configuration options will be documented as they become available."],
  ["How do I get started?", "Create an account to explore the workspace, or get in touch to discuss your team's requirements."],
  ["Is SemaDesk available now?", "Availability and rollout details will be shared as the product moves through development. You can register your interest in the meantime."],
];

function SectionHeading({ eyebrow, title, description }: { eyebrow: string; title: string; description: string }) {
  return <div className="mx-auto mb-14 max-w-2xl text-center"><p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-primary">{eyebrow}</p><h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">{title}</h2><p className="mt-4 text-base leading-7 text-muted-foreground sm:text-lg">{description}</p></div>;
}

export default function MarketingLandingPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [yearly, setYearly] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);
  const { theme, setTheme } = useTheme();
  const links = [["Features", "#features"], ["Why SemaDesk", "#about"], ["Pricing", "#pricing"], ["FAQ", "#faq"]];

  return (
    <main className="min-h-screen overflow-hidden bg-background text-foreground">
      <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3">
        <nav className="mx-auto flex max-w-7xl items-center justify-between rounded-2xl border border-border/70 bg-background/85 px-4 py-3 shadow-sm backdrop-blur-xl sm:px-6">
          <Link href="/" className="flex items-center gap-2.5" aria-label="SemaDesk home">
            <span className="grid size-9 place-items-center rounded-xl bg-primary text-primary-foreground"><IconMessageCircle size={21} stroke={2.2} /></span>
            <span className="text-lg font-bold tracking-tight">SemaDesk<span className="text-primary">.</span></span>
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
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-2 text-xs font-semibold tracking-wide text-primary"><span className="size-1.5 rounded-full bg-primary" /> CUSTOMER WORK, MADE CLEARER <IconArrowUpRight size={14} /></div>
          <h1 className="mx-auto max-w-4xl text-5xl font-semibold leading-[1.04] tracking-[-0.055em] sm:text-7xl lg:text-[5.5rem]">Make every customer conversation <span className="text-primary">count.</span></h1>
          <p className="mx-auto mt-7 max-w-2xl text-base leading-7 text-muted-foreground sm:text-xl sm:leading-8">A more organised way to manage customer relationships, coordinate your team and keep the next step in sight.</p>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link href="/auth/sign-up" className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-primary px-7 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/20 transition hover:-translate-y-0.5 hover:opacity-90">Explore SemaDesk <IconArrowUpRight size={17} /></Link>
            <a href="#features" className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-border bg-background px-7 text-sm font-semibold transition hover:bg-muted"><IconPlayerPlay size={17} /> Discover the platform</a>
          </div>
          <div className="mx-auto mt-16 max-w-5xl rounded-[28px] border border-border/80 bg-card p-2 shadow-2xl shadow-primary/10 sm:p-3">
            <div className="overflow-hidden rounded-[20px] border border-border bg-muted/40">
              <div className="flex items-center gap-2 border-b border-border bg-background px-4 py-3"><span className="size-2.5 rounded-full bg-red-400/80" /><span className="size-2.5 rounded-full bg-amber-400/80" /><span className="size-2.5 rounded-full bg-emerald-400/80" /><span className="ml-3 text-xs text-muted-foreground">SemaDesk workspace</span></div>
              <div className="grid min-h-[310px] grid-cols-1 text-left sm:grid-cols-[190px_1fr]">
                <aside className="hidden border-r border-border bg-background p-4 sm:block"><div className="mb-7 flex items-center gap-2 text-xs font-bold"><span className="grid size-6 place-items-center rounded-md bg-primary text-primary-foreground"><IconMessageCircle size={14} /></span> SemaDesk</div><p className="mb-3 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">Workspace</p>{["Overview","Customers","Conversations","Tasks","Reports"].map((v,i)=><div key={v} className={`mb-1 flex items-center gap-2 rounded-lg px-3 py-2 text-xs ${i===0?"bg-primary/10 font-semibold text-primary":"text-muted-foreground"}`}><span className="size-1.5 rounded-full bg-current opacity-70" />{v}</div>)}</aside>
                <div className="p-5 sm:p-7"><div className="flex flex-wrap items-start justify-between gap-3"><div><p className="text-xs text-muted-foreground">Workspace overview</p><h3 className="mt-1 text-xl font-semibold">Good morning, team</h3></div><span className="rounded-full border bg-background px-3 py-1.5 text-[10px] text-muted-foreground">Workspace preview</span></div><div className="mt-6 grid gap-3 sm:grid-cols-3">{[["Open conversations","24","+12% this week"],["Customers","1,284","Across your workspace"],["Follow-ups due","08","Needs attention"]].map(([a,b,c])=><div key={a} className="rounded-xl border bg-background p-4"><p className="text-xs text-muted-foreground">{a}</p><p className="mt-2 text-2xl font-semibold tracking-tight">{b}</p><p className="mt-1 text-[10px] text-muted-foreground">{c}</p></div>)}</div><div className="mt-4 rounded-xl border bg-background p-4"><div className="mb-4 flex items-center justify-between"><p className="text-xs font-semibold">Recent activity</p><span className="text-[10px] text-primary">View all</span></div>{[["New customer enquiry","Conversation assigned to Support"],["Follow-up scheduled","Next step added to customer record"],["Customer record updated","Contact information was refreshed"]].map(([a,b],i)=><div key={a} className="flex items-center gap-3 border-t py-3 first:border-0"><span className="grid size-8 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary"><IconMessageCircle size={15} /></span><div className="min-w-0"><p className="text-xs font-medium">{a}</p><p className="mt-0.5 truncate text-[10px] text-muted-foreground">{b}</p></div><span className="ml-auto text-[10px] text-muted-foreground">{["2m","18m","1h"][i]}</span></div>)}</div></div>
              </div>
            </div>
          </div>
          <p className="mt-5 text-xs text-muted-foreground">A product preview illustration · Final workspace details may evolve</p>
        </motion.div>
      </section>

      <section id="about" className="border-y border-border/70 bg-muted/25 px-5 py-12"><div className="mx-auto grid max-w-6xl gap-8 text-center sm:grid-cols-3 sm:text-left"><div className="flex items-center justify-center gap-3 sm:justify-start"><IconWorld className="text-primary" size={23} /><div><p className="text-sm font-semibold">One customer view</p><p className="text-xs text-muted-foreground">Keep useful context together</p></div></div><div className="flex items-center justify-center gap-3 sm:justify-start"><IconUsers className="text-primary" size={23} /><div><p className="text-sm font-semibold">A coordinated team</p><p className="text-xs text-muted-foreground">Make ownership visible</p></div></div><div className="flex items-center justify-center gap-3 sm:justify-start"><IconChartBar className="text-primary" size={23} /><div><p className="text-sm font-semibold">Clearer operations</p><p className="text-xs text-muted-foreground">See what needs attention</p></div></div></div></section>

      <section id="features" className="px-5 py-24 sm:py-32"><div className="mx-auto max-w-7xl"><SectionHeading eyebrow="Everything in view" title="Less chasing. More meaningful work." description="Give your team a shared foundation for managing customer relationships and the work that follows." /><div className="grid gap-px overflow-hidden rounded-3xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">{features.map((feature,i)=><motion.article key={feature.title} initial={{opacity:0,y:18}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*.06}} className="group bg-background p-8 transition hover:bg-muted/40 sm:p-9"><span className="mb-7 grid size-11 place-items-center rounded-xl border border-primary/15 bg-primary/5 text-primary transition group-hover:scale-105"><feature.icon size={22} stroke={1.8} /></span><h3 className="text-lg font-semibold tracking-tight">{feature.title}</h3><p className="mt-3 text-sm leading-6 text-muted-foreground">{feature.body}</p></motion.article>)}</div></div></section>

      <section className="bg-foreground px-5 py-24 text-background sm:py-28"><div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-[.9fr_1.1fr]"><div><p className="mb-3 text-xs font-semibold uppercase tracking-[.22em] text-primary-foreground/60">A better rhythm</p><h2 className="text-3xl font-semibold tracking-tight sm:text-5xl">Your team should spend time helping customers, not hunting for context.</h2><p className="mt-5 max-w-lg text-sm leading-7 text-background/65 sm:text-base">SemaDesk brings the moving parts of customer work into a more coherent workspace, so the details and the next action are easier to find.</p><Link href="/auth/sign-up" className="mt-8 inline-flex items-center gap-2 rounded-full bg-background px-6 py-3 text-sm font-semibold text-foreground transition hover:opacity-90">Get started <IconArrowUpRight size={16} /></Link></div><div className="grid gap-3 sm:grid-cols-2"><div className="rounded-2xl border border-background/15 bg-background/5 p-6 sm:translate-y-8"><IconMessageCircle className="mb-8 text-background/70" size={25}/><p className="text-2xl font-semibold">Context</p><p className="mt-2 text-sm leading-6 text-background/60">The conversation and customer details stay connected.</p></div><div className="rounded-2xl border border-background/15 bg-background/5 p-6"><IconRoute className="mb-8 text-background/70" size={25}/><p className="text-2xl font-semibold">Continuity</p><p className="mt-2 text-sm leading-6 text-background/60">Make the next step easier to see and own.</p></div></div></div></section>

      <section id="testimonials" className="px-5 py-24 sm:py-32"><div className="mx-auto max-w-7xl"><SectionHeading eyebrow="Designed around real work" title="A clearer way to work together." description="A customer workspace should make good service easier to deliver, for every person on the team."/><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{reviews.map((review,i)=><article key={review.name} className="rounded-2xl border bg-card p-6"><div className="mb-7 flex gap-1 text-primary">{Array.from({length:5}).map((_,n)=><span key={n}>✳</span>)}</div><p className="text-sm leading-6 text-foreground">“{review.quote}”</p><div className="mt-7 border-t pt-4"><p className="text-sm font-semibold">{review.name}</p><p className="mt-1 text-xs text-muted-foreground">{review.role}</p></div></article>)}</div></div></section>

      <section id="pricing" className="bg-muted/30 px-5 py-24 sm:py-32"><div className="mx-auto max-w-7xl"><SectionHeading eyebrow="Plans that grow with you" title="Find the right fit for your team." description="We are shaping SemaDesk around the needs of growing customer-facing teams. Talk with us about the right setup."/><div className="mb-8 flex items-center justify-center gap-3 text-sm"><span className={!yearly?"font-semibold text-foreground":"text-muted-foreground"}>Monthly</span><button onClick={()=>setYearly(!yearly)} aria-label="Toggle billing period" className={`relative h-6 w-11 rounded-full transition ${yearly?"bg-primary":"bg-muted-foreground/30"}`}><span className={`absolute top-1 size-4 rounded-full bg-white transition ${yearly?"left-6":"left-1"}`}/></button><span className={yearly?"font-semibold text-foreground":"text-muted-foreground"}>Annual</span><span className="rounded-full bg-primary/10 px-2.5 py-1 text-[10px] font-semibold text-primary">Discuss options</span></div><div className="grid gap-4 lg:grid-cols-3">{plans.map(plan=><article key={plan.name} className={`relative flex flex-col rounded-2xl border p-7 ${plan.featured?"border-primary bg-background shadow-xl shadow-primary/10":"bg-card"}`}>{plan.featured&&<span className="absolute right-5 top-5 rounded-full bg-primary px-3 py-1 text-[10px] font-semibold text-primary-foreground">POPULAR</span>}<h3 className="text-xl font-semibold">{plan.name}</h3><p className="mt-2 min-h-12 text-sm leading-6 text-muted-foreground">{plan.description}</p><p className="mt-6 text-3xl font-semibold tracking-tight">Let’s talk</p><p className="mt-1 text-xs text-muted-foreground">Tailored to your requirements</p><Link href="/auth/sign-up" className={`mt-6 inline-flex h-11 items-center justify-center gap-2 rounded-full text-sm font-semibold transition ${plan.featured?"bg-primary text-primary-foreground hover:opacity-90":"border bg-background hover:bg-muted"}`}>Discuss this plan <IconArrowUpRight size={16}/></Link><div className="my-6 border-t"/><p className="mb-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground">What’s included</p><ul className="space-y-3">{plan.features.map(item=><li key={item} className="flex gap-2 text-sm"><IconCheck className="shrink-0 text-primary" size={17}/>{item}</li>)}</ul></article>)}</div></div></section>

      <section id="faq" className="px-5 py-24 sm:py-32"><div className="mx-auto max-w-3xl"><SectionHeading eyebrow="Questions, answered" title="Frequently asked questions" description="A few things you may want to know about SemaDesk."/><div className="divide-y rounded-2xl border px-6">{faqs.map(([question,answer],i)=><div key={question}><button onClick={()=>setOpenFaq(openFaq===i?-1:i)} className="flex w-full items-center justify-between gap-5 py-5 text-left text-sm font-semibold"><span>{question}</span><IconChevronDown size={18} className={`shrink-0 text-muted-foreground transition ${openFaq===i?"rotate-180":""}`}/></button>{openFaq===i&&<p className="max-w-2xl pb-5 pr-8 text-sm leading-6 text-muted-foreground">{answer}</p>}</div>)}</div></div></section>

      <section className="px-5 pb-24"><div className="mx-auto max-w-6xl overflow-hidden rounded-[28px] bg-primary px-7 py-14 text-center text-primary-foreground sm:px-12 sm:py-20"><p className="text-xs font-semibold uppercase tracking-[.22em] opacity-70">Bring your customer work together</p><h2 className="mx-auto mt-4 max-w-3xl text-3xl font-semibold tracking-tight sm:text-5xl">Make space for better customer relationships.</h2><p className="mx-auto mt-5 max-w-xl text-sm leading-6 opacity-75 sm:text-base">Start exploring a more organised way to manage the work behind every customer interaction.</p><Link href="/auth/sign-up" className="mt-8 inline-flex h-12 items-center gap-2 rounded-full bg-background px-7 text-sm font-semibold text-foreground transition hover:-translate-y-0.5">Create your account <IconArrowUpRight size={17}/></Link></div></section>

      <footer className="border-t px-5 py-12"><div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 sm:flex-row sm:items-center"><div><Link href="/" className="text-lg font-bold tracking-tight">SemaDesk<span className="text-primary">.</span></Link><p className="mt-2 max-w-sm text-xs leading-5 text-muted-foreground">A clearer workspace for customer relationships and the teams behind them.</p></div><div className="flex flex-wrap gap-x-6 gap-y-3 text-xs text-muted-foreground"><a href="#features" className="hover:text-foreground">Features</a><a href="#pricing" className="hover:text-foreground">Plans</a><a href="#faq" className="hover:text-foreground">FAQ</a><Link href="/auth/sign-in" className="hover:text-foreground">Log in</Link><Link href="/auth/sign-up" className="hover:text-foreground">Sign up</Link></div><p className="text-xs text-muted-foreground">© {new Date().getFullYear()} SemaDesk. All rights reserved.</p></div></footer>
    </main>
  );
}

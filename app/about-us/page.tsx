import FooterPageShell from "@/app/components/FooterPageShell";
import {
  Building2,
  CircleCheck,
  HeartHandshake,
  Network,
  ShieldCheck,
  Sparkles,
  Target,
  UsersRound,
} from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About CareerMed | Healthcare Recruitment Platform",
  description:
    "CareerMed connects healthcare professionals, healthcare institutions, and career opportunities across India.",
  openGraph: {
    title: "About CareerMed | Healthcare Recruitment Platform",
    description:
      "Connecting healthcare professionals, healthcare institutions, and opportunities across India.",
    url: "https://www.careermed.in/about-us",
  },
  alternates: { canonical: "/about-us" },
};

const professionalBenefits = [
  "Create and maintain their professional profiles.",
  "Build, upload and update their resumes.",
  "Discover employment opportunities across India.",
  "Connect with hospitals, clinics, diagnostic centres and other healthcare organisations.",
  "Explore career opportunities at different stages of their professional journey.",
];

const commitments = [
  { label: "Accessibility", icon: UsersRound },
  { label: "Transparency", icon: ShieldCheck },
  { label: "Professional growth", icon: Sparkles },
  { label: "Mutual trust", icon: HeartHandshake },
];

export default function AboutUsPage() {
  return (
    <FooterPageShell
      eyebrow="About CareerMed"
      title="Connecting Healthcare Professionals. Empowering Healthcare Institutions."
      description="A healthcare-focused professional networking and recruitment platform for opportunities across India."
      icon={HeartHandshake}
    >
      <div className="space-y-8">
        <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-blue-950/5 sm:p-10">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_18rem] lg:items-center">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
                About CareerMed
              </h2>
              <div className="mt-5 space-y-4 text-base leading-7 text-slate-600">
                <p>
                  CareerMed is a healthcare-focused professional networking and recruitment platform
                  operated by <strong className="font-semibold text-slate-900">Lifemate Healthcare Private Limited</strong>, created with a vision to connect healthcare professionals, healthcare institutions and opportunities across India.
                </p>
                <p>
                  We believe that finding the right professional opportunity should be simple,
                  accessible and transparent, and that every healthcare institution, irrespective of
                  its size or location, should have access to the talent it needs.
                </p>
                <p>
                  CareerMed aims to bring the diverse healthcare workforce onto a common platform,
                  including doctors, nurses, dentists, pharmacists, physiotherapists, allied healthcare
                  professionals, technicians, healthcare administrators and other healthcare support
                  professionals.
                </p>
              </div>
            </div>
            <div className="rounded-2xl border border-blue-100 bg-gradient-to-br from-blue-50 to-cyan-50 p-7">
              <Network className="h-10 w-10 text-blue-600" aria-hidden="true" />
              <p className="mt-5 text-sm font-semibold uppercase tracking-[0.16em] text-blue-700">
                Built for India
              </p>
              <p className="mt-3 text-lg font-semibold leading-7 text-slate-900">
                A common platform for the healthcare workforce and the institutions it serves.
              </p>
            </div>
          </div>
        </article>

        <section className="grid gap-6 lg:grid-cols-2">
          <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-violet-50 text-violet-700">
              <Target className="h-6 w-6" aria-hidden="true" />
            </span>
            <h2 className="mt-5 text-2xl font-bold text-slate-950">Our Vision</h2>
            <p className="mt-4 leading-7 text-slate-600">
              To build a trusted and inclusive professional network for the Indian healthcare
              industry, connecting healthcare professionals with meaningful career opportunities and
              enabling healthcare institutions to find the right talent.
            </p>
          </article>

          <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-50 text-cyan-700">
              <Building2 className="h-6 w-6" aria-hidden="true" />
            </span>
            <h2 className="mt-5 text-2xl font-bold text-slate-950">For Healthcare Employers</h2>
            <p className="mt-4 leading-7 text-slate-600">
              CareerMed aims to provide an accessible platform to publish vacancies, discover
              suitable candidates and simplify recruitment.
            </p>
          </article>
        </section>

        <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-blue-700">
              Our platform
            </p>
            <h2 className="mt-3 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
              What We Aim to Offer
            </h2>
            <p className="mt-4 leading-7 text-slate-600">
              CareerMed is designed to be more than just a job portal. We aspire to create a
              professional ecosystem where healthcare professionals can:
            </p>
          </div>
          <ul className="mt-7 grid gap-4 md:grid-cols-2">
            {professionalBenefits.map((benefit) => (
              <li
                key={benefit}
                className="flex gap-3 rounded-2xl border border-slate-100 bg-slate-50/70 p-4 text-sm leading-6 text-slate-700"
              >
                <CircleCheck className="mt-0.5 h-5 w-5 shrink-0 text-blue-600" aria-hidden="true" />
                <span>{benefit}</span>
              </li>
            ))}
          </ul>
          <p className="mt-7 leading-7 text-slate-600">
            Our approach is to keep essential platform services accessible, with basic registration
            and job-seeking services free for candidates. Optional premium services may be introduced
            to provide additional value to professionals and employers.
          </p>
        </article>

        <article className="rounded-3xl border border-blue-100 bg-gradient-to-br from-blue-50 via-white to-cyan-50 p-6 shadow-sm sm:p-10">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-blue-700">
            Our Healthcare Foundation
          </p>
          <h2 className="mt-3 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
            Experience informed by healthcare delivery
          </h2>
          <div className="mt-5 space-y-4 leading-7 text-slate-600">
            <p>
              CareerMed is operated by <strong className="font-semibold text-slate-900">Lifemate Healthcare Private Limited</strong>, an organisation with experience in healthcare delivery and hospital management.
            </p>
            <p>
              Our association with <strong className="font-semibold text-slate-900">Dr Mate Hospital, Narayangaon, Maharashtra</strong>, provides us with practical insights into the everyday challenges of healthcare recruitment, workforce requirements and hospital operations.
            </p>
            <p>
              This experience has helped shape our understanding of the needs of both healthcare employers and professionals. We recognise that recruitment in healthcare is not simply about filling vacancies; it is about connecting the right people with institutions where their skills and services can make a difference.
            </p>
            <p>
              Dr Mate Hospital is one of the healthcare institutions associated with Lifemate Healthcare and may also use CareerMed for its recruitment requirements. CareerMed, however, is intended to serve healthcare professionals and employers across India on an open and equitable basis.
            </p>
          </div>
        </article>

        <section className="rounded-3xl bg-slate-950 px-6 py-10 text-white shadow-xl shadow-slate-950/15 sm:px-10">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-cyan-300">Our Commitment</p>
          <h2 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">
            Built on access, clarity and trust.
          </h2>
          <p className="mt-5 max-w-3xl leading-7 text-slate-300">
            We believe that healthcare professionals deserve better access to career opportunities
            and healthcare institutions deserve a simpler way to find the right people. We are
            committed to building a platform based on accessibility, transparency, professional growth
            and mutual trust.
          </p>
          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {commitments.map(({ label, icon: Icon }) => (
              <div key={label} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-4">
                <Icon className="h-5 w-5 text-cyan-300" aria-hidden="true" />
                <span className="text-sm font-semibold text-white">{label}</span>
              </div>
            ))}
          </div>
          <p className="mt-8 max-w-3xl leading-7 text-slate-300">
            Whether you are a fresh graduate entering the healthcare workforce, an experienced
            professional exploring new opportunities or a healthcare institution looking for talent,
            CareerMed welcomes you.
          </p>
          <p className="mt-6 text-lg font-bold text-cyan-200">
            CareerMed – Connecting Healthcare. Creating Opportunities.
          </p>
        </section>
      </div>
    </FooterPageShell>
  );
}

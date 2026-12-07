import Navbar from "@/app/components/Navbar";
import {
  ArrowRight,
  BadgeCheck,
  BriefcaseBusiness,
  Building2,
  ClipboardCheck,
  FileText,
  GraduationCap,
  HeartPulse,
  Stethoscope,
  UsersRound,
} from "lucide-react";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Career Resources | Healthcare Career Guidance | CareerMed",
  description:
    "Practical career guides for Indian healthcare professionals and employers: resumes, interviews, early-career choices, nursing, allied health, and recruitment.",
  openGraph: {
    title: "Healthcare Career Resources | CareerMed",
    description:
      "Practical, India-focused career guidance for healthcare professionals and employers.",
    url: "https://www.careermed.in/career-resources",
  },
  alternates: { canonical: "/career-resources" },
};

const professionalGuides = [
  {
    title: "Resume and CV preparation for healthcare professionals",
    description:
      "Present your qualifications, registrations, clinical experience and skills in a format employers can scan quickly.",
    icon: FileText,
    points: [
      "Start with your current contact details, city and a concise professional summary.",
      "List qualifications, university or institution, completion year and active registrations accurately.",
      "Show practical exposure: departments, procedures, patient volumes, equipment or systems used, where relevant.",
      "Tailor the CV for each role and keep supporting documents ready, but share only what a genuine employer requires.",
    ],
  },
  {
    title: "Interview preparation for doctors and nurses",
    description:
      "Prepare for clinical, behavioural and workplace questions with examples drawn from your real experience.",
    icon: ClipboardCheck,
    points: [
      "Review the hospital, department, shift model and role description before the interview.",
      "Prepare clear examples of teamwork, patient communication, clinical judgement, escalation and documentation.",
      "Be ready to discuss registrations, availability, preferred location, notice period and compensation expectations honestly.",
      "Ask about induction, staffing, reporting structure, patient safety processes and professional-development opportunities.",
    ],
  },
  {
    title: "Career opportunities for fresh MBBS graduates",
    description:
      "Build a strong foundation through supervised clinical work while planning your next academic or professional step.",
    icon: GraduationCap,
    points: [
      "Explore roles such as junior resident, medical officer, casualty medical officer, clinical associate and research assistant.",
      "Choose positions that offer appropriate supervision, structured exposure and clear learning opportunities.",
      "Keep your medical registration, internship records, certifications and professional documents current.",
      "Consider how each role supports your longer-term plan, whether that is postgraduate preparation, clinical practice or healthcare management.",
    ],
  },
  {
    title: "Career options for specialists and superspecialists",
    description:
      "Evaluate opportunities based on clinical scope, service model, professional autonomy and patient-care support.",
    icon: Stethoscope,
    points: [
      "Compare the department's infrastructure, referral pathways, case mix and available diagnostic or procedural support.",
      "Clarify consultation schedules, on-call expectations, team composition and administrative responsibilities.",
      "Discuss credentialing, clinical governance, documentation standards and indemnity requirements before joining.",
      "Look for roles that align with your clinical interests, location preferences and long-term practice goals.",
    ],
  },
  {
    title: "Nursing career opportunities",
    description:
      "Identify roles that value your speciality experience, registration status and commitment to safe patient care.",
    icon: HeartPulse,
    points: [
      "Highlight your nursing qualification, state registration, speciality areas and clinical competencies.",
      "Explore opportunities in wards, critical care, emergency, OT, dialysis, oncology, community health and administration.",
      "Ask about nurse-to-patient ratios, shift rotation, mentoring, accommodation or transport support where applicable.",
      "Maintain records of mandatory training, BLS/ACLS or other certifications relevant to your intended role.",
    ],
  },
  {
    title: "Guidance for technicians and allied healthcare professionals",
    description:
      "Make your technical skills, equipment exposure and quality practices visible to prospective employers.",
    icon: BadgeCheck,
    points: [
      "Clearly state your diploma or degree, registrations where applicable and years of hands-on experience.",
      "List modalities, instruments, laboratory systems, software or protocols you have worked with.",
      "Demonstrate awareness of safety, infection control, documentation, quality assurance and patient communication.",
      "Consider employers that provide supervised learning and progression into senior technical or coordination roles.",
    ],
  },
];

const employerTips = [
  "Write role descriptions that clearly state the department, required qualification, registration, experience, location, shift expectations and compensation range where possible.",
  "Use a structured shortlisting process that evaluates essential credentials, relevant experience and role-specific skills fairly.",
  "Plan interview panels and timelines in advance, and communicate promptly with candidates after key stages.",
  "Verify professional credentials through appropriate channels and maintain a documented, lawful recruitment process.",
  "Support new hires with a clear induction plan, reporting structure and information on clinical or operational standards.",
];

export default function CareerResourcesPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen overflow-hidden bg-slate-50">
        <section className="relative border-b border-blue-100 bg-gradient-to-br from-blue-50 via-white to-cyan-50">
          <div className="absolute -left-24 top-0 h-72 w-72 rounded-full bg-blue-200/30 blur-3xl" />
          <div className="absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-cyan-200/35 blur-3xl" />
          <div className="relative mx-auto max-w-5xl px-4 py-16 text-center sm:px-6 lg:px-8 lg:py-20">
            <span className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white/80 px-3 py-1.5 text-sm font-semibold text-blue-700 shadow-sm">
              <GraduationCap className="h-4 w-4" aria-hidden="true" /> Career guidance
            </span>
            <h1 className="mx-auto mt-5 max-w-4xl text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl">
              Build your healthcare career with clarity.
            </h1>
            <p className="mx-auto mt-4 max-w-3xl text-base leading-7 text-slate-600 sm:text-lg">
              Practical, India-focused guidance for healthcare professionals at every career stage
              and for employers building stronger healthcare teams.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.16em] text-blue-700">
                  For healthcare professionals
                </p>
                <h2 className="mt-2 text-2xl font-bold text-slate-950">Choose the guide that fits your next step.</h2>
              </div>
              <Link
                href="/dashboard/jobseeker/resume/build"
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
              >
                Open Resume Builder <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            {professionalGuides.map(({ title, description, icon: Icon, points }) => (
              <article key={title} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <h2 className="mt-5 text-xl font-bold tracking-tight text-slate-950">{title}</h2>
                <p className="mt-3 leading-7 text-slate-600">{description}</p>
                <ul className="mt-5 space-y-3">
                  {points.map((point) => (
                    <li key={point} className="flex gap-3 text-sm leading-6 text-slate-600">
                      <BadgeCheck className="mt-0.5 h-5 w-5 shrink-0 text-cyan-600" aria-hidden="true" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <article className="mt-8 rounded-3xl border border-violet-100 bg-gradient-to-br from-violet-50 via-white to-cyan-50 p-6 shadow-sm sm:p-10">
            <div className="max-w-3xl">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-violet-100 text-violet-700">
                <Building2 className="h-6 w-6" aria-hidden="true" />
              </span>
              <p className="mt-5 text-sm font-semibold uppercase tracking-[0.16em] text-violet-700">
                For hospitals and healthcare employers
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
                Recruitment that respects clinical standards and candidates&apos; time.
              </h2>
              <p className="mt-4 leading-7 text-slate-600">
                Thoughtful recruitment helps healthcare institutions find suitable professionals
                while giving candidates a clear and respectful experience.
              </p>
            </div>
            <ul className="mt-7 grid gap-4 md:grid-cols-2">
              {employerTips.map((tip) => (
                <li key={tip} className="flex gap-3 rounded-2xl border border-violet-100 bg-white/80 p-4 text-sm leading-6 text-slate-700">
                  <UsersRound className="mt-0.5 h-5 w-5 shrink-0 text-violet-700" aria-hidden="true" />
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </article>

          <section className="mt-8 rounded-3xl bg-slate-950 px-6 py-9 text-center text-white shadow-xl shadow-slate-950/15 sm:px-10">
            <BriefcaseBusiness className="mx-auto h-8 w-8 text-cyan-300" aria-hidden="true" />
            <h2 className="mt-4 text-2xl font-bold">Ready to explore opportunities?</h2>
            <p className="mx-auto mt-3 max-w-2xl leading-7 text-slate-300">
              Create your profile, keep your information current and explore healthcare roles that
              match your skills and career goals.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link href="/view-jobs" className="rounded-xl bg-white px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-50">
                Browse Jobs
              </Link>
              <Link href="/dashboard/jobseeker/resume/build" className="rounded-xl border border-white/20 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10">
                Build Your Resume
              </Link>
            </div>
          </section>
        </section>
      </main>
    </>
  );
}

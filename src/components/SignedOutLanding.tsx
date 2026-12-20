import { useState } from 'react';
import { BookOpen, Award, FileSpreadsheet, Mail } from 'lucide-react';

interface SignedOutLandingProps {
  onSignIn: () => Promise<void>;
  isSigningIn: boolean;
  notice: string | null;
}

const HERO_IMG = '/src/assets/images/hero_nepal_campus_1797734112991.jpg';

export function SignedOutLanding({
  onSignIn,
  isSigningIn,
  notice,
}: SignedOutLandingProps) {
  const [heroFailed, setHeroFailed] = useState(false);

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] flex flex-col">
      {/* Minimal 3-zone top bar */}
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-6">
          <span
            className="whitespace-nowrap shrink-0 text-lg font-bold tracking-tight text-slate-900"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            K12 Test-Kit Nepal
          </span>
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
            <a href="#modules" className="whitespace-nowrap shrink-0 hover:text-slate-900 transition-colors">
              Curriculum
            </a>
            <a href="#science-cert" className="whitespace-nowrap shrink-0 hover:text-slate-900 transition-colors">
              Science 700
            </a>
            <a href="#workspace" className="whitespace-nowrap shrink-0 hover:text-slate-900 transition-colors">
              Google Workspace
            </a>
          </nav>
          <button
            type="button"
            onClick={onSignIn}
            disabled={isSigningIn}
            className="whitespace-nowrap shrink-0 rounded-lg bg-[#b91c1c] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#991b1b] disabled:opacity-60"
          >
            {isSigningIn ? 'Connecting…' : 'Connect Google'}
          </button>
        </div>
      </header>

      {/* Main split hero */}
      <main className="flex-1">
        <section className="mx-auto max-w-6xl px-6 py-12 lg:py-16">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
            <div className="flex flex-col justify-center lg:col-span-6">
              <p className="text-xs font-semibold tracking-wider text-[#b91c1c]">
                NEB K12 Assessment · Classes 1–12 &amp; Science Stream
              </p>
              <h1
                className="mt-4 text-4xl font-bold leading-[1.12] tracking-tight text-slate-900 lg:text-[46px]"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Nepal’s structured exam kit powered by Google Sheets.
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600">
                Deliver randomized NEB MCQ exams across Classes 1 to 12 (100 marks for major subjects, 50 for minor), run the 700-mark Science Stream certification battery, generate live Google Forms quizzes, and send score reports via Gmail.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={onSignIn}
                  disabled={isSigningIn}
                  className="gsi-material-button"
                >
                  <div className="gsi-material-button-content-wrapper">
                    <div className="gsi-material-button-icon">
                      <svg
                        version="1.1"
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 48 48"
                        className="block h-full w-full"
                      >
                        <path
                          fill="#EA4335"
                          d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
                        />
                        <path
                          fill="#4285F4"
                          d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
                        />
                        <path
                          fill="#FBBC05"
                          d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"
                        />
                        <path
                          fill="#34A853"
                          d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
                        />
                        <path fill="none" d="M0 0h48v48H0z" />
                      </svg>
                    </div>
                    <span>{isSigningIn ? 'Signing in…' : 'Sign in with Google'}</span>
                  </div>
                </button>
                <span className="text-xs text-slate-500">
                  Connects Sheets · Forms · Gmail · Drive
                </span>
              </div>

              {notice && (
                <div className="mt-5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
                  {notice}
                </div>
              )}
            </div>

            <div className="lg:col-span-6">
              <div className="relative h-full min-h-[300px] overflow-hidden rounded-xl border border-slate-200 bg-slate-900">
                {!heroFailed ? (
                  <img
                    src={HERO_IMG}
                    alt="Sunlit study hall overlooking Himalayan peaks in Nepal"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroFailed(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-slate-800 via-slate-900 to-[#7f1d1d] p-8 text-center text-white">
                    <BookOpen className="h-12 w-12 text-white/80" />
                    <p
                      className="mt-4 text-2xl font-semibold"
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      Nepal NEB K12 Assessment Portal
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Full-width structural strip below hero split */}
          <div
            id="modules"
            className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-slate-200 bg-slate-200 sm:grid-cols-2 lg:grid-cols-4"
          >
            <div className="bg-white p-6">
              <BookOpen className="h-5 w-5 text-[#b91c1c]" />
              <h2 className="mt-3 text-sm font-semibold text-slate-900">
                Classes 1–12 NEB Subjects
              </h2>
              <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                100-mark major and 50-mark minor MCQ exams with sequential class unlocking after passing.
              </p>
            </div>
            <div id="science-cert" className="bg-white p-6">
              <Award className="h-5 w-5 text-[#1e3a8a]" />
              <h2 className="mt-3 text-sm font-semibold text-slate-900">
                Science Stream 700 Marks
              </h2>
              <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                Physics, Chemistry, Math/Biology, Computer, English, Nepali, and GK &amp; History of Nepal.
              </p>
            </div>
            <div id="workspace" className="bg-white p-6">
              <FileSpreadsheet className="h-5 w-5 text-[#047857]" />
              <h2 className="mt-3 text-sm font-semibold text-slate-900">
                Google Sheets &amp; Forms
              </h2>
              <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                Stores student rosters, scores, unseen-question logs, and exports live Google Form quizzes.
              </p>
            </div>
            <div className="bg-white p-6">
              <Mail className="h-5 w-5 text-slate-700" />
              <h2 className="mt-3 text-sm font-semibold text-slate-900">
                Automated Gmail Reports
              </h2>
              <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                Sends formatted GPA score slips and official 700-mark certification notices to students.
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-5 text-xs text-slate-500">
          <span>K12 Test-Kit Nepal · Aligned to NEB &amp; CDC Curriculum</span>
          <span>Live data stored exclusively in your connected Google account</span>
        </div>
      </footer>
    </div>
  );
}

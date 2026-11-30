import type { Metadata } from 'next';
import Image from 'next/image';
import { Header } from '@/components/ui/header-2';
import { Footer } from '@/components/ui/footer-section';

export const metadata: Metadata = {
  title: 'Founders | codzec Innovations',
  description:
    'Meet the founders and team behind codzec Innovations — the leadership and people driving delivery.',
};

type Person = {
  name: string;
  role: string;
  tag: string;
  focus: string[];
  photo?: string;
};

const founders: Person[] = [
  {
    name: 'Shubdeep Singh',
    role: 'CEO & CFO',
    tag: 'Co-Founder',
    focus: ['Strategy & Vision', 'Finance', 'Business Growth'],
    photo: '/team/shubdeep-singh.png',
  },
  {
    name: 'Ankit Chaudhary',
    role: 'CTO & COO',
    tag: 'Co-Founder',
    focus: ['Technology', 'Operations', 'Delivery'],
    photo: '/team/ankit-chaudhary.jpeg',
  },
];

const team: Person[] = [
  {
    name: 'Saksham Chaudhary',
    role: 'Team Member',
    tag: 'Team',
    focus: ['Project Delivery'],
    photo: '/team/saksham-chaudhary.png',
  },
  {
    name: 'Devwrat Chaudhary',
    role: 'Team Member',
    tag: 'Team',
    focus: ['Project Delivery'],
    photo: '/team/devwrat-chaudhary.png',
  },
  {
    name: 'Ankit Sharma',
    role: 'QA Lead',
    tag: 'Team',
    focus: ['Quality Assurance', 'Testing'],
    photo: '/team/ankit-sharma.jpg',
  },
];

const ACCENTS = {
  mint: { color: '#50d5b7', to: '#74f2d6' },
  orange: { color: '#ff9f43', to: '#ffc078' },
} as const;

type Accent = keyof typeof ACCENTS;

const CONTAINER = 'mx-auto w-full max-w-[1320px] px-4 sm:px-8 xl:px-16';

function initials(name: string) {
  return name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
}

function Avatar({ name, photo, accent }: { name: string; photo?: string; accent: Accent }) {
  const { color, to } = ACCENTS[accent];
  if (photo) {
    return (
      <div
        className="relative size-24 shrink-0 overflow-hidden rounded-2xl border sm:size-28"
        style={{ borderColor: `${color}4D` }}
      >
        <Image
          src={photo}
          alt={`Portrait of ${name}`}
          fill
          sizes="(min-width: 640px) 112px, 96px"
          className="object-cover object-top"
        />
      </div>
    );
  }
  return (
    <div
      className="relative flex size-24 shrink-0 items-center justify-center rounded-2xl border border-white/10 sm:size-28"
      style={{ background: `linear-gradient(135deg, ${color}26, ${to}0A)` }}
    >
      <span
        className="text-3xl font-bold tracking-tight text-transparent bg-clip-text sm:text-4xl"
        style={{ backgroundImage: `linear-gradient(135deg, ${color}, ${to})` }}
      >
        {initials(name)}
      </span>
    </div>
  );
}

function PersonRow({ person, accent }: { person: Person; accent: Accent }) {
  const { color } = ACCENTS[accent];
  return (
    <article className="group relative overflow-hidden rounded-2xl border border-white/10 bg-[#0e1220] transition-all duration-300 hover:border-white/20 hover:shadow-[0_20px_60px_rgba(0,0,0,0.45)]">
      {/* accent bar */}
      <span
        aria-hidden
        className="absolute inset-y-0 left-0 w-1 opacity-70 transition-opacity group-hover:opacity-100"
        style={{ backgroundColor: color }}
      />

      <div className="grid items-center gap-6 p-6 sm:p-8 lg:grid-cols-[auto_minmax(0,1.2fr)_minmax(0,1fr)] lg:gap-12 lg:px-12 lg:py-10">
        {/* avatar */}
        <Avatar name={person.name} photo={person.photo} accent={accent} />

        {/* identity */}
        <div>
          <p
            className="text-[11px] font-semibold uppercase tracking-[0.22em]"
            style={{ color }}
          >
            {person.tag}
          </p>
          <h3 className="mt-2 text-2xl font-bold leading-tight tracking-tight text-[#f7f8fb] md:text-3xl">
            {person.name}
          </h3>
          <span
            className="mt-4 inline-flex items-center rounded-full border px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-widest"
            style={{ color, borderColor: `${color}4D`, backgroundColor: `${color}0D` }}
          >
            {person.role}
          </span>
        </div>

        {/* focus areas */}
        <div className="border-t border-white/10 pt-6 lg:border-t-0 lg:border-l lg:pl-12 lg:pt-0">
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#c8c9d5]/60">
            Focus Areas
          </p>
          <ul className="flex flex-wrap gap-2">
            {person.focus.map((item) => (
              <li
                key={item}
                className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 text-sm text-[#c8c9d5]"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  );
}

function SectionHeading({
  eyebrow,
  title,
  description,
  accent,
}: {
  eyebrow: string;
  title: string;
  description: string;
  accent: Accent;
}) {
  return (
    <div className="mb-10 flex flex-col gap-4 border-b border-white/10 pb-8 md:flex-row md:items-end md:justify-between md:gap-12">
      <div>
        <p
          className="mb-2 text-[11px] font-semibold uppercase tracking-[0.22em]"
          style={{ color: ACCENTS[accent].color }}
        >
          {eyebrow}
        </p>
        <h2 className="text-3xl font-bold tracking-tight text-[#f7f8fb] md:text-4xl">{title}</h2>
      </div>
      <p className="max-w-md text-base leading-relaxed text-[#c8c9d5] md:text-right">
        {description}
      </p>
    </div>
  );
}

export default function FoundersPage() {
  const stats = [
    { value: String(founders.length).padStart(2, '0'), label: 'Co-Founders' },
    { value: String(team.length).padStart(2, '0'), label: 'Team Members' },
    { value: String(founders.length + team.length).padStart(2, '0'), label: 'People Strong' },
  ];

  return (
    <>
      <Header />

      <main id="main">
        {/* ── HERO ── */}
        <section className={`${CONTAINER} pt-20 pb-16`}>
          <div className="grid items-end gap-12 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
            <div>
              <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#50d5b7]">
                Leadership
              </p>
              <h1 className="mb-5 text-5xl font-bold leading-[1.06] tracking-tight text-[#f7f8fb] md:text-6xl">
                Meet the{' '}
                <span className="bg-gradient-to-r from-[#50d5b7] to-[#74f2d6] bg-clip-text text-transparent">
                  Founders
                </span>
                .
              </h1>
              <p className="max-w-2xl text-lg leading-relaxed text-[#c8c9d5]">
                The people behind codzec Innovations — founding leadership setting direction, and
                the team turning it into delivery.
              </p>
            </div>

            <dl className="grid grid-cols-3 divide-x divide-white/10 rounded-2xl border border-white/10 bg-[#0e1220]">
              {stats.map((stat) => (
                <div key={stat.label} className="px-4 py-6 text-center sm:px-6 sm:py-8">
                  <dd className="text-3xl font-bold tracking-tight text-[#f7f8fb] sm:text-4xl">
                    {stat.value}
                  </dd>
                  <dt className="mt-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#c8c9d5]/70 sm:text-[11px]">
                    {stat.label}
                  </dt>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* ── FOUNDING TEAM ── */}
        <section className={`${CONTAINER} py-12`}>
          <SectionHeading
            eyebrow="Founding Team"
            title="Leadership"
            description="Setting the company's direction across strategy, finance, technology and operations."
            accent="mint"
          />
          <div className="flex flex-col gap-5">
            {founders.map((person) => (
              <PersonRow key={person.name} person={person} accent="mint" />
            ))}
          </div>
        </section>

        {/* ── TEAM MEMBERS ── */}
        <section className={`${CONTAINER} py-12 pb-24`}>
          <SectionHeading
            eyebrow="Our Team"
            title="Team Members"
            description="The people turning plans into delivered work for our clients."
            accent="orange"
          />
          <div className="flex flex-col gap-5">
            {team.map((person) => (
              <PersonRow key={person.name} person={person} accent="orange" />
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

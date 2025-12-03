import React from 'react'
import { motion } from 'framer-motion'

const name = 'Muhammad Hasim'
const title = 'Software Engineer with Specialisation in Backend Engineering'

const bio = `I build, Sync and async-first backend systems and integrations while continuing to learn and improve. I focus on practical, maintainable solutions for real-world problems.`

const skills = [
  'Python',
  'JavaScript',
  'C',
  'Rust (Learning)',
  'Async / Concurrency',
  'RabbitMQ',
  'SQL Databases: PostgreSQL, MySQL',
  'NoSQL Databases: MongoDB, Redis',
  'Docker',
  'BullMQ / Queues',
  'FFmpeg (Video Processing)',
  'LLM integrations (Gemini / AI)',
  'CI/CD (Railway)'
]

const featured = [
  {
    name: 'Blip — YouTube Compliance Tool',
    desc: 'Full-stack video compliance system with keyword flagging, FFmpeg frame extraction, Google AI Studio (Speech & Vision), Redis/BullMQ queues, and automatic content moderation pipeline.',
    tech: ['Node.js', 'BullMQ', 'Redis', 'FFmpeg', 'Google AI'],
    repo: 'https://github.com/LunarKhord/Ronen'
  },
  {
    name: 'API Gateway (Notification System)',
    desc: 'Event-driven Notification API Gateway using FastAPI, RabbitMQ, and Redis. Priority queues, real-time status tracking, and producer/consumer roles.',
    tech: ['FastAPI', 'RabbitMQ', 'Redis', 'Docker'],
    repo: 'https://github.com/LunarKhord/api-gateway-service'
  },
  {
    name: 'Omi — AI Parcel Tracker',
    desc: 'LLM-enabled parcel-tracking assistant with structured data extraction and async pipelines (Gemini + Telex + FastAPI).',
    tech: ['FastAPI', 'Gemini API', 'PostgreSQL', 'Async'],
    repo: 'https://github.com/LunarKhord/Omi'
  },
  {
    name: 'Currency Exchange API',
    desc: 'Country & exchange rate API that fetches external data, computes estimates, caches results in MySQL, and serves filtered queries.',
    tech: ['FastAPI', 'MySQL', 'HTTPX', 'SQLAlchemy'],
    repo: 'https://github.com/LunarKhord/task-3-currency-exchange'
  }
]

const otherProjects = [
  { name: 'String Analyzer', repo: 'https://github.com/LunarKhord/task-1-string-analyzer' },
  { name: 'Blip (Ronen)', repo: 'https://github.com/BugFixDotExe/blip' },
  { name: 'Simple Shell (C)', repo: 'https://github.com/r-shekinah/simple_shell' }
]

export default function App() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
      <header className="max-w-4xl mx-auto p-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">{name}</h1>
          <p className="text-sm text-slate-600">{title}</p>
        </div>
        <nav className="space-x-4 text-sm">
          <a href="#projects" className="hover:underline">Projects</a>
          <a href="#skills" className="hover:underline">Skills</a>
          <a href="#contact" className="hover:underline">Contact</a>
        </nav>
      </header>

      <main className="max-w-4xl mx-auto px-6 pb-20">
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center py-10">
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }} className="md:col-span-2">
            <h2 className="text-4xl font-extrabold">Hi, I&apos;m {name}.</h2>
            <p className="mt-4 text-slate-700 leading-relaxed">{bio}</p>

            <div className="mt-6 flex gap-3">
              <a href="#projects" className="inline-block bg-slate-900 text-white px-4 py-2 rounded-md shadow-sm hover:opacity-95">See Projects</a>
              <a href="#contact" className="inline-block border border-slate-300 px-4 py-2 rounded-md text-slate-700 hover:bg-slate-100">Get in touch</a>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.15 }} className="flex items-center justify-center">
            <div className="w-36 h-36 rounded-full bg-gradient-to-br from-indigo-500 to-sky-400 flex items-center justify-center text-white text-3xl font-bold">MH</div>
          </motion.div>
        </section>

        <section id="skills" className="py-8">
          <h3 className="text-2xl font-semibold">Skills</h3>
          <p className="text-slate-600 mt-2">Core backend skills and systems experience.</p>
          <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {skills.map((s) => (
              <div key={s} className="bg-white border p-3 rounded-md text-sm shadow-sm">{s}</div>
            ))}
          </div>
        </section>

        <section id="projects" className="py-8">
          <h3 className="text-2xl font-semibold">Featured Projects</h3>
          <p className="text-slate-600 mt-2">Selected work that showcases system design, async architecture, and full-stack ownership.</p>

          <div className="mt-6 space-y-4">
            {featured.map((p) => (
              <motion.article key={p.name} whileHover={{ y: -4 }} className="bg-white border rounded-lg p-4 shadow-sm">
                <div className="flex items-start justify-between">
                  <div>
                    <h4 className="text-lg font-semibold">{p.name}</h4>
                    <p className="mt-2 text-slate-700">{p.desc}</p>
                    <div className="mt-3 text-xs text-slate-600 flex gap-2 flex-wrap">
                      {p.tech.map((t) => (
                        <span key={t} className="px-2 py-1 bg-slate-100 rounded">{t}</span>
                      ))}
                    </div>
                  </div>
                  <div className="text-right">
                    <a href={p.repo} target="_blank" rel="noreferrer" className="text-indigo-600 text-sm hover:underline">View Repo</a>
                    <div className="mt-2 text-xs text-slate-500">Deployments: see README</div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>

          <div className="mt-8">
            <h4 className="text-lg font-medium">Other Projects</h4>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {otherProjects.map((o) => (
                <div key={o.name} className="bg-white border rounded-md p-3 flex items-center justify-between">
                  <div>
                    <div className="font-medium">{o.name}</div>
                    <div className="text-xs text-slate-500">Open-source · collaborative</div>
                  </div>
                  <a href={o.repo} target="_blank" rel="noreferrer" className="text-indigo-600 text-sm hover:underline">Repo</a>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="py-8">
          <h3 className="text-2xl font-semibold">Contact</h3>
          <p className="text-slate-600 mt-2">I&apos;m open to engineering roles, collaborations, and contract work.</p>

          <div className="mt-4 grid sm:grid-cols-2 gap-4">
            <div className="bg-white border rounded-md p-4">
              <div className="text-sm text-slate-700">Email</div>
              <a className="mt-1 block text-indigo-600 font-medium" href="mailto:krazygenus@gmail.com">krazygenus@gmail.com</a>
            </div>
            <div className="bg-white border rounded-md p-4">
              <div className="text-sm text-slate-700">GitHub</div>
              <a className="mt-1 block text-indigo-600 font-medium" href="https://github.com/LunarKhord" target="_blank" rel="noreferrer">github.com/LunarKhord</a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t py-6 mt-10">
        <div className="max-w-4xl mx-auto px-6 text-center text-sm text-slate-500">© {new Date().getFullYear()} {name} · Software Engineer</div>
      </footer>
    </div>
  )
}

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Briefcase, MapPin, Calendar, CheckCircle2 } from 'lucide-react';

const internships = [
  {
    company: 'ABB',
    role: 'Tester Internship',
    period: 'Aug 2025 - Present',
    location: 'Bengaluru',
    type: 'On-site',
    color: 'from-purple-600 to-fuchsia-500',
    emoji: '🧪',
    certificate: null,
    points: [
      'Developed and maintained unit test cases using Angular, Jasmine, and Karma, achieving 85%+ code coverage across major components, services, and utility files.',
      'Implemented test coverage analysis and optimized existing test suites to improve code quality, stability, and regression safety.',
    ],
  },
  {
    company: 'Azhizen Solutions',
    role: 'Software Developer Internship',
    period: 'Feb 2025 - May 2025',
    location: 'Erode',
    type: 'On-site',
    color: 'from-violet-600 to-purple-500',
    emoji: '💻',
    certificate: '/assets/Mouleeswaran R_Azhizen_Completion_Certificate.png',
    points: [
      'Delivered 2+ customized portfolio websites, improving user engagement by 20% through client-aligned UI/UX design.',
      'Optimized front-end and back-end integration, reducing page load time by 30% and improving overall application performance.',
    ],
  },
];

export default function Experience() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="experience" className="section relative overflow-hidden">
      <div className="orb w-72 h-72 bg-purple-700 top-1/2 right-0 opacity-15" />

      <div ref={ref} className="max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="tag mb-4">Work History</span>
          <h2 className="section-title gradient-text mt-3">Internship Experience</h2>
        </motion.div>

        {/* Education chips first */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="glass-dark rounded-2xl p-6 mb-12"
        >
          <div className="flex items-center gap-3 mb-5">
            <div className="w-10 h-10 gradient-purple rounded-xl flex items-center justify-center text-lg">🎓</div>
            <h3 className="font-semibold text-white text-lg">Education</h3>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="glass rounded-xl p-4">
              <div className="text-purple-400 font-semibold text-sm mb-1">B.Tech – AI & Data Science</div>
              <div className="text-white/80 text-sm">K S Rangasamy College of Technology, Bhavani</div>
              <div className="text-white/50 text-xs mt-1">Jan 2023 – Present | CGPA: 9.20 | Dean's List (All Semesters)</div>
            </div>
            <div className="glass rounded-xl p-4">
              <div className="text-purple-400 font-semibold text-sm mb-1">LeetCode & DSA</div>
              <div className="text-white/80 text-sm">500+ Problems Solved</div>
              <div className="text-white/50 text-xs mt-1">Arrays, Trees, Graphs, DP & more · Daily Practice</div>
            </div>
          </div>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          <div className="timeline-line" />
          <div className="space-y-8 pl-10">
            {internships.map((item, i) => (
              <motion.div
                key={item.company}
                initial={{ opacity: 0, x: -40 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.3 + i * 0.18, duration: 0.6, ease: [0.22,1,0.36,1] }}
              >
                {/* Timeline dot */}
                <div className={`absolute left-0 top-4 w-8 h-8 rounded-full bg-gradient-to-br ${item.color} flex items-center justify-center text-sm shadow-lg`}
                  style={{ marginLeft: '0px' }}>
                  {item.emoji}
                </div>

                <div className="glass-dark rounded-2xl p-6 poly-card">
                  <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                    <div>
                      <h3 className="font-bold text-white text-lg">{item.company}</h3>
                      <div className={`text-sm font-semibold bg-gradient-to-r ${item.color} bg-clip-text text-transparent`}>
                        {item.role}
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-1">
                      <div className="flex items-center gap-1.5 text-xs text-white/50">
                        <Calendar size={11} />
                        {item.period}
                      </div>
                      <div className="flex items-center gap-1.5 text-xs text-white/50">
                        <MapPin size={11} />
                        {item.location}
                      </div>
                      <span className="tag text-xs">{item.type}</span>
                    </div>
                  </div>

                  <ul className="space-y-2 mb-6">
                    {item.points.map((p, j) => (
                      <li key={j} className="flex items-start gap-2.5 text-white/65 text-sm">
                        <CheckCircle2 size={14} className="text-purple-400 mt-0.5 shrink-0" />
                        {p}
                      </li>
                    ))}
                  </ul>

                  {/* Certificate buttons */}
                  {item.certificate && (
                    <div className="flex flex-wrap gap-3 pt-4 border-t border-white/10">
                      <a
                        href={item.certificate}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-gradient-to-r from-purple-600 to-fuchsia-600 text-white text-sm font-semibold hover:shadow-lg hover:shadow-purple-500/50 transition-all duration-300"
                      >
                        <span>📂</span> Open Certificate
                      </a>
                      <a
                        href={item.certificate}
                        download
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-gradient-to-r from-fuchsia-600 to-pink-600 text-white text-sm font-semibold hover:shadow-lg hover:shadow-pink-500/50 transition-all duration-300"
                      >
                        <span>⬇️</span> Download Certificate
                      </a>
                    </div>
                  )}
                
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

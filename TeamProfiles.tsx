import { motion } from 'framer-motion'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { Linkedin, Mail, Award, Users, Code, Palette } from 'lucide-react'
import { team } from '../lib/content'

const skillIcons: Record<string, any> = {
  'Strategic Planning': Award,
  'AI/ML': Code,
  'Digital Transformation': Users,
  'Team Leadership': Users,
  'System Architecture': Code,
  'Cloud Computing': Code,
  'DevOps': Code,
  'Team Management': Users,
  'Machine Learning': Code,
  'Deep Learning': Code,
  'NLP': Code,
  'Computer Vision': Code,
  'UX Design': Palette,
  'User Research': Users,
  'Design Systems': Palette,
  'Prototyping': Palette,
  'React': Code,
  'Node.js': Code,
  'React Native': Code,
  'TypeScript': Code,
  'Agile/Scrum': Users,
  'Project Management': Users,
  'Risk Management': Award,
  'Client Relations': Users
}

export default function TeamProfiles() {
  const reduceMotion = useReducedMotion()

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  } as const

  const itemVariants = {
    hidden: { opacity: 0, y: 20, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }
    }
  } as const

  return (
    <section className="py-16 bg-gradient-to-br from-black via-cyan-900/20 to-magenta-900/20 relative overflow-hidden">
      {/* Holographic bg elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-20 h-20 bg-cyan-400/20 rounded-full blur-xl animate-pulse" />
        <div className="absolute bottom-10 right-10 w-32 h-32 bg-magenta-400/20 rounded-full blur-xl animate-pulse" />
      </div>
      <div className="container-px mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="section-title text-cyan-400">Meet Our Team</h2>
          <p className="section-subtitle text-slate-300">
            Our diverse team of experts brings together decades of experience in technology, design, and business transformation.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid gap-8 md:grid-cols-2 lg:grid-cols-3"
        >
          {team.map((member, index) => (
            <motion.div
              key={member.name}
              variants={itemVariants}
              className="group card rounded-2xl overflow-hidden border border-cyan-400/20 bg-black/50 backdrop-blur-sm shadow-2xl shadow-cyan-500/10 hover:shadow-2xl hover:shadow-magenta-500/20 transition-all duration-300 relative"
              style={{
                boxShadow: '0 0 20px rgba(0, 255, 255, 0.1)'
              }}
              whileHover={!reduceMotion ? { 
                scale: 1.05, 
                rotateY: 5,
                boxShadow: '0 0 30px rgba(0, 255, 255, 0.3), 0 0 40px rgba(255, 0, 128, 0.2)'
              } : {}}
            >
              <div className="relative overflow-hidden rounded-t-xl">
                <motion.img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover rounded-t-xl"
                  initial={{ scale: 1 }}
                  whileHover={!reduceMotion ? { scale: 1.05 } : {}}
                  transition={{ duration: 0.3 }}
                  onError={(e) => {
                    (e.currentTarget as HTMLElement).style.display = 'none';
                    (e.currentTarget.nextElementSibling as HTMLElement).style.display = 'flex';
                  }}
                />
                <div className="aspect-square bg-gradient-to-br from-cyan-500/20 to-magenta-500/20 dark:from-slate-700 dark:to-slate-600 flex items-center justify-center ring-2 ring-cyan-400/30" style={{ display: 'none' }}>
                  <div className="text-6xl font-bold text-cyan-400">
                    {member.name.split(' ').map(n => n[0]).join('')}
                  </div>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold mb-1 text-slate-100 drop-shadow-md">{member.name}</h3>
                <p className="text-cyan-400 font-medium mb-3">{member.role}</p>

                <p className="text-slate-300 text-sm mb-4 line-clamp-3">
                  {member.bio}
                </p>

                <div className="mb-4">
                  <div className="flex flex-wrap gap-2 mb-3">
                    {member.skills.slice(0, 3).map((skill) => {
                      const IconComponent = skillIcons[skill] || Code
                      return (
                        <motion.div
                          key={skill}
                          className="flex items-center gap-1 px-2 py-1 bg-cyan-500/20 text-cyan-400 border border-cyan-400/30 backdrop-blur-sm rounded-md text-xs shadow-lg shadow-cyan-500/20"
                          whileHover={!reduceMotion ? { 
                            scale: 1.05, 
                            boxShadow: '0 0 15px rgba(0, 255, 255, 0.4)' 
                          } : {}}
                        >
                          <motion.div
                            animate={!reduceMotion ? { rotate: 360 } : {}}
                            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                          >
                            <IconComponent size={12} />
                          </motion.div>
                          {skill}
                        </motion.div>
                      )
                    })}
                  </div>
                </div>

                <div className="flex items-center justify-between text-sm text-slate-400 mb-4">
                  <span>{member.experience}</span>
                  <span>{member.education}</span>
                </div>

                <div className="flex gap-2">
                  <motion.a
                    href={member.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-black/50 border border-cyan-400/30 text-cyan-400 backdrop-blur-sm rounded-lg transition-all duration-300 hover:bg-cyan-500/10 hover:border-cyan-400/50"
                    whileHover={!reduceMotion ? { 
                      scale: 1.05, 
                      boxShadow: '0 0 15px rgba(0, 255, 255, 0.3)' 
                    } : {}}
                    aria-label={`LinkedIn profile of ${member.name}`}
                  >
                    <Linkedin size={16} />
                    LinkedIn
                  </motion.a>
                  <motion.a
                    href={`mailto:${member.email}`}
                    className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-black/50 border border-magenta-400/30 text-magenta-400 backdrop-blur-sm rounded-lg transition-all duration-300 hover:bg-magenta-500/10 hover:border-magenta-400/50"
                    whileHover={!reduceMotion ? { 
                      scale: 1.05, 
                      boxShadow: '0 0 15px rgba(255, 0, 128, 0.3)' 
                    } : {}}
                    aria-label={`Email ${member.name}`}
                  >
                    <Mail size={16} />
                    Email
                  </motion.a>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <p className="text-slate-300 mb-6">
            Want to join our talented team? We're always looking for passionate individuals.
          </p>
          <a
            href="/careers"
            className="btn-outline border-cyan-400/50 text-cyan-400 hover:bg-cyan-500/10"
          >
            View Open Positions
          </a>
        </motion.div>
      </div>
    </section>
  )
}

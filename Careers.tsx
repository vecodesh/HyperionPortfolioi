import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { MapPin, Clock, Users, Award, ArrowRight, CheckCircle, Star, Briefcase, GraduationCap, Heart } from 'lucide-react';
import Section from '../components/Section';
import CTA from '../components/CTA';

const Careers = () => {
  const openPositions = [
    {
      id: 1,
      title: "Senior Full Stack Developer",
      department: "Engineering",
      location: "Chennai, India",
      type: "Full-time",
      experience: "5+ years",
      description: "Lead the development of cutting-edge web applications using React, Node.js, and cloud technologies.",
      requirements: [
        "5+ years of full-stack development experience",
        "Expertise in React, Node.js, and TypeScript",
        "Experience with cloud platforms (AWS/Azure)",
        "Strong problem-solving and communication skills"
      ],
      benefits: ["Competitive salary", "Health insurance", "Flexible work hours", "Professional development budget"],
      featured: true
    },
    {
      id: 2,
      title: "AI/ML Engineer",
      department: "AI Research",
      location: "Remote",
      type: "Full-time",
      experience: "3+ years",
      description: "Develop and implement machine learning models and AI solutions for enterprise clients.",
      requirements: [
        "3+ years of ML/AI experience",
        "Proficiency in Python, TensorFlow, PyTorch",
        "Experience with data pipelines and MLOps",
        "Strong mathematical and statistical background"
      ],
      benefits: ["Stock options", "Remote work", "Conference attendance", "Research time"],
      featured: true
    },
    {
      id: 3,
      title: "DevOps Engineer",
      department: "Infrastructure",
      location: "Chennai, India",
      type: "Full-time",
      experience: "4+ years",
      description: "Manage and optimize our cloud infrastructure and deployment pipelines.",
      requirements: [
        "4+ years of DevOps experience",
        "Expertise in Docker, Kubernetes, CI/CD",
        "Experience with AWS/Azure cloud services",
        "Strong automation and scripting skills"
      ],
      benefits: ["Performance bonus", "Learning budget", "Health & wellness", "Team events"],
      featured: false
    },
    {
      id: 4,
      title: "UX/UI Designer",
      department: "Design",
      location: "Hybrid",
      type: "Full-time",
      experience: "3+ years",
      description: "Create intuitive and beautiful user experiences for our digital products.",
      requirements: [
        "3+ years of UX/UI design experience",
        "Proficiency in Figma, Sketch, Adobe Creative Suite",
        "Strong portfolio showcasing user-centered design",
        "Experience with design systems and prototyping"
      ],
      benefits: ["Creative freedom", "Design tools budget", "Portfolio projects", "Mentorship program"],
      featured: false
    }
  ];

  const companyValues = [
    {
      icon: <Users size={48} />,
      title: "Collaborative Culture",
      description: "We believe in the power of teamwork and open communication to achieve extraordinary results."
    },
    {
      icon: <Award size={48} />,
      title: "Excellence Driven",
      description: "We strive for excellence in everything we do, from code quality to client relationships."
    },
    {
      icon: <GraduationCap size={48} />,
      title: "Continuous Learning",
      description: "We invest in our team's growth with training, conferences, and learning opportunities."
    },
    {
      icon: <Heart size={48} />,
      title: "Work-Life Balance",
      description: "We understand that great work comes from happy, well-rested team members."
    }
  ];

  const perks = [
    "Competitive salary and equity options",
    "Comprehensive health insurance",
    "Flexible work arrangements",
    "Professional development budget",
    "Latest technology and tools",
    "Team building activities",
    "Mentorship programs",
    "Conference and training opportunities",
    "Wellness programs",
    "Generous vacation policy"
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight">
              Join Our Team
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-gray-300">
              Build the future of technology with passionate innovators and industry leaders.
            </p>
            <div className="flex flex-wrap justify-center gap-6 text-lg">
              <div className="flex items-center gap-2">
                <MapPin size={20} />
                <span>Chennai, India</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock size={20} />
                <span>Flexible Hours</span>
              </div>
              <div className="flex items-center gap-2">
                <Users size={20} />
                <span>50+ Team Members</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Company Values */}
      <Section title="Our Values" subtitle="What drives us forward">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {companyValues.map((value, index) => (
            <motion.div
              key={index}
              className="text-center bg-gray-800 dark:bg-gray-100 p-8 rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-2 transition-all duration-300 border border-gray-700 dark:border-gray-300"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <div className="text-primary-400 mb-6 flex justify-center">
                {value.icon}
              </div>
              <h3 className="text-2xl font-bold mb-4 text-white dark:text-gray-900">{value.title}</h3>
              <p className="text-gray-400 dark:text-gray-600 leading-relaxed">{value.description}</p>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Open Positions */}
      <Section title="Open Positions" subtitle="Find your next opportunity">
        <div className="space-y-8">
          {openPositions.map((position, index) => (
            <motion.div
              key={position.id}
              className={`bg-gray-800 dark:bg-gray-100 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-700 dark:border-gray-300 overflow-hidden group ${position.featured ? 'ring-2 ring-blue-500' : ''}`}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
            >
              {position.featured && (
                <div className="bg-blue-600 text-white px-4 py-2 text-sm font-medium text-center">
                  Featured Position
                </div>
              )}
              
              <div className="p-8">
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6">
                  <div>
                    <h3 className="text-2xl font-bold mb-2 text-white dark:text-gray-900 group-hover:text-blue-400 transition-colors">
                      {position.title}
                    </h3>
                    <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 dark:text-gray-500 mb-4">
                      <div className="flex items-center gap-1">
                        <Briefcase size={16} />
                        <span>{position.department}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <MapPin size={16} />
                        <span>{position.location}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock size={16} />
                        <span>{position.type}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Star size={16} />
                        <span>{position.experience}</span>
                      </div>
                    </div>
                  </div>
                  <Link
                    to="/contact"
                    className="mt-4 lg:mt-0 inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white font-semibold rounded-full hover:bg-blue-700 transform hover:scale-105 transition-all duration-300"
                  >
                    Apply Now
                    <ArrowRight size={16} />
                  </Link>
                </div>

                <p className="text-gray-400 dark:text-gray-600 mb-6 text-lg leading-relaxed">
                  {position.description}
                </p>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <div>
                    <h4 className="text-lg font-semibold mb-4 text-white dark:text-gray-900">Requirements</h4>
                    <ul className="space-y-2">
                      {position.requirements.map((req, reqIndex) => (
                        <li key={reqIndex} className="flex items-start gap-2 text-gray-400 dark:text-gray-600">
                          <CheckCircle size={16} className="text-green-500 mt-1 flex-shrink-0" />
                          <span>{req}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div>
                    <h4 className="text-lg font-semibold mb-4 text-white dark:text-gray-900">Benefits</h4>
                    <ul className="space-y-2">
                      {position.benefits.map((benefit, benIndex) => (
                        <li key={benIndex} className="flex items-start gap-2 text-gray-400 dark:text-gray-600">
                          <CheckCircle size={16} className="text-green-500 mt-1 flex-shrink-0" />
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Perks & Benefits */}
      <Section title="Perks & Benefits" subtitle="We take care of our team">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {perks.map((perk, index) => (
            <motion.div
              key={index}
              className="flex items-center gap-3 bg-gray-800 dark:bg-gray-100 p-4 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 border border-gray-700 dark:border-gray-300"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: index * 0.05 }}
            >
              <CheckCircle size={20} className="text-green-500 flex-shrink-0" />
              <span className="text-white dark:text-gray-900">{perk}</span>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Application Process */}
      <Section title="Application Process" subtitle="How to join our team">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {[
            { step: "1", title: "Apply", description: "Submit your application with resume and portfolio" },
            { step: "2", title: "Review", description: "Our team reviews your application and qualifications" },
            { step: "3", title: "Interview", description: "Technical and cultural fit interviews with the team" },
            { step: "4", title: "Decision", description: "We make our decision and extend an offer" }
          ].map((process, index) => (
            <motion.div
              key={index}
              className="text-center bg-gray-800 dark:bg-gray-100 p-6 rounded-xl shadow-lg border border-gray-700 dark:border-gray-300"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                {process.step}
              </div>
              <h3 className="text-xl font-bold mb-2 text-white dark:text-gray-900">{process.title}</h3>
              <p className="text-gray-400 dark:text-gray-600">{process.description}</p>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Call to Action */}
      <CTA
        title="Ready to Join Our Team?"
        description="Don't see the perfect role? We're always looking for exceptional talent. Send us your resume and let's start a conversation."
        buttonText="Send Your Resume"
        buttonLink="/contact"
      />
    </div>
  );
};

export default Careers;




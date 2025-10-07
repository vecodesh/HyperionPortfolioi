import { useState } from 'react'
import { motion } from 'framer-motion'
import { CheckCircle, AlertCircle } from 'lucide-react'
import { FormField, RippleButton } from '../components/MicroInteractions'

interface FormData {
  name: string
  email: string
  company: string
  message: string
}

interface FormErrors {
  name?: string
  email?: string
  message?: string
}

export default function Contact() {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    company: '',
    message: ''
  })
  const [errors, setErrors] = useState<FormErrors>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [submitProgress, setSubmitProgress] = useState(0)

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {}

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required'
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email'
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Message is required'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))

    // Clear error when user starts typing
    if (errors[name as keyof FormErrors]) {
      setErrors(prev => ({ ...prev, [name]: undefined }))
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) return

    setIsSubmitting(true)

    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 2000))

    setIsSubmitting(false)
    setSubmitted(true)
    setFormData({ name: '', email: '', company: '', message: '' })
  }

  if (submitted) {
    return (
      <section className="container-px mx-auto py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-md mx-auto text-center"
        >
          <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
          <h1 className="text-3xl font-bold mb-4">Thank You!</h1>
          <p className="text-slate-600 mb-6">We've received your message and will get back to you within 24 hours.</p>
          <button
            onClick={() => setSubmitted(false)}
            className="btn-outline"
          >
            Send Another Message
          </button>
        </motion.div>
      </section>
    )
  }

  return (
    <section className="container-px mx-auto py-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className="section-title">Get In Touch</h1>
        <p className="section-subtitle">Ready to transform your business with cutting-edge technology? Let's discuss your project.</p>

        <div className="mt-12 grid gap-10 md:grid-cols-2">
          <motion.form
            onSubmit={handleSubmit}
            className="card space-y-6"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <FormField
              label="Full Name"
              error={errors.name}
              required
            >
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                className="w-full rounded-lg border border-slate-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Your full name"
              />
            </FormField>

            <FormField
              label="Email Address"
              error={errors.email}
              required
            >
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                className="w-full rounded-lg border border-slate-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="your.email@company.com"
              />
            </FormField>

            <div>
              <label className="block text-sm font-medium mb-2">Company</label>
              <input
                type="text"
                name="company"
                value={formData.company}
                onChange={handleInputChange}
                className="w-full rounded-lg border border-slate-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Your company name"
              />
            </div>

            <FormField
              label="Project Details"
              error={errors.message}
              required
            >
              <textarea
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                rows={5}
                className="w-full rounded-lg border border-slate-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Tell us about your project, goals, and timeline..."
              />
            </FormField>

            <RippleButton
              type="submit"
              disabled={isSubmitting}
              loading={isSubmitting}
              className="w-full"
              variant="primary"
              size="large"
            >
              {isSubmitting ? 'Sending...' : 'Schedule a Meeting'}
            </RippleButton>
          </motion.form>

          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
          >
            <div className="card">
              <h3 className="text-lg font-semibold mb-4">Contact Information</h3>
              <div className="space-y-3 text-slate-600">
                <div className="flex items-center gap-3">
                  <span className="font-medium min-w-[80px]">Phone:</span>
                  <span>+91 88838 72262</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-medium min-w-[80px]">Email:</span>
                  <span>hts.hyperiontechnologysolutions@gmail.com</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-medium min-w-[80px]">Website:</span>
                  <span>htssoftech.com</span>
                </div>
              </div>
            </div>

            <div className="card">
              <h3 className="text-lg font-semibold mb-4">Office Address</h3>
              <p className="text-slate-600">
                Sri Sai Homes, Shanthi Nikethan Colony,<br />
                Pallikaranai, Chennai,<br />
                Tamil Nadu 600100
              </p>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  )
}





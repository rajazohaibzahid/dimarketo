import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useSearchParams } from 'react-router-dom'
import { Info, CircleCheck } from 'lucide-react'
import { services } from '../../data/services'
import { contactSchema } from '../../utils/contactSchema'
import Button from '../ui/Button'
export default function ContactForm() {
  const [params] = useSearchParams()
  const [status, setStatus] = useState(null)
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      service: services.some((item) => item.slug === params.get('service'))
        ? params.get('service')
        : '',
    },
  })
  async function onSubmit(values) {
    setStatus(null)
    const endpoint = import.meta.env.VITE_CONTACT_ENDPOINT
    if (!endpoint) {
      setStatus({
        type: 'pending',
        text: 'Your details passed validation, but nothing was sent. Message delivery is not connected yet. Please keep a copy of your brief.',
      })
      return
    }
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(values),
        signal: AbortSignal.timeout(15000),
      })
      if (!response.ok) throw new Error('Submission failed')
      setStatus({
        type: 'success',
        text: 'Your brief was accepted by our message service. Thank you for getting in touch.',
      })
      reset()
    } catch {
      setStatus({
        type: 'error',
        text: 'We couldn’t send your message. Your details are still here — please try again later.',
      })
    }
  }
  function fieldProps(name) {
    return {
      ...register(name),
      id: name,
      'aria-invalid': !!errors[name],
      'aria-describedby': errors[name] ? `${name}-error` : undefined,
    }
  }
  function error(name) {
    return (
      errors[name] && (
        <span id={`${name}-error`} className="field-error">
          {errors[name].message}
        </span>
      )
    )
  }
  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="contact-form">
      <div className="form-row">
        <div className="field">
          <label htmlFor="name">
            Your name <span>*</span>
          </label>
          <input
            {...fieldProps('name')}
            autoComplete="name"
            placeholder="Alex Morgan"
            maxLength={100}
            required
          />
          {error('name')}
        </div>
        <div className="field">
          <label htmlFor="email">
            Email address <span>*</span>
          </label>
          <input
            {...fieldProps('email')}
            type="email"
            autoComplete="email"
            placeholder="alex@company.com"
            maxLength={254}
            required
          />
          {error('email')}
        </div>
      </div>
      <div className="field">
        <label htmlFor="company">
          Company <span className="optional">(optional)</span>
        </label>
        <input
          {...fieldProps('company')}
          autoComplete="organization"
          placeholder="Your company or brand"
          maxLength={150}
        />
        {error('company')}
      </div>
      <div className="field">
        <label htmlFor="service">
          What can we help you with? <span>*</span>
        </label>
        <select {...fieldProps('service')} required>
          <option value="" disabled>
            Select a service
          </option>
          {services.map((item) => (
            <option key={item.slug} value={item.slug}>
              {item.title}
            </option>
          ))}
          <option value="not-sure">Let’s figure it out together</option>
        </select>
        {error('service')}
      </div>
      <div className="field">
        <label htmlFor="description">
          Tell us about your project <span>*</span>
        </label>
        <textarea
          {...fieldProps('description')}
          rows={5}
          placeholder="The idea, the challenge, what you’d like to achieve…"
          maxLength={5000}
          required
        />
        {error('description')}
      </div>
      {!import.meta.env.VITE_CONTACT_ENDPOINT && (
        <div className="form-notice">
          <Info size={18} aria-hidden="true" />
          <p>
            Message delivery is being set up. You can check your brief here, but this form cannot
            send messages yet.
          </p>
        </div>
      )}
      <p className="form-privacy">
        Please share only information relevant to your project. Don’t include passwords or sensitive
        personal information.
      </p>
      <Button type="submit" disabled={isSubmitting}>
        {isSubmitting
          ? 'Sending your brief…'
          : import.meta.env.VITE_CONTACT_ENDPOINT
            ? 'Send project brief'
            : 'Check project brief'}
      </Button>
      {status && (
        <div
          className={`form-status ${status.type}`}
          role={status.type === 'error' ? 'alert' : 'status'}
        >
          {status.type === 'success' && <CircleCheck size={18} aria-hidden="true" />}
          {status.text}
        </div>
      )}
    </form>
  )
}

import { useState } from 'react'
import './ContactUs.css'

const EMPTY_FORM = {
  name: '',
  email: '',
  message: '',
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validate(form) {
  const errors = {}

  if (!form.name.trim()) {
    errors.name = 'وارد کردن نام الزامی است.'
  }

  if (!form.email.trim()) {
    errors.email = 'وارد کردن ایمیل الزامی است.'
  } else if (!EMAIL_PATTERN.test(form.email.trim())) {
    errors.email = 'ایمیل وارد شده معتبر نیست.'
  }

  if (!form.message.trim()) {
    errors.message = 'وارد کردن پیام الزامی است.'
  }

  return errors
}

function ContactUs() {
  const [form, setForm] = useState(EMPTY_FORM)
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
    setSent(false)
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    const nextErrors = validate(form)
    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) {
      setSent(false)
      return
    }

    setForm(EMPTY_FORM)
    setSent(true)
  }

  return (
    <section className="contact" dir="rtl">
      <h1>تماس با ما</h1>
      <p className="contact-intro">
        پرسش، پیشنهاد یا انتقادی دارید؟ فرم زیر را پر کنید تا در اولین فرصت پاسخ
        شما را بدهیم.
      </p>

      <div className="contact-layout">
        <form className="contact-form" onSubmit={handleSubmit} noValidate>
          <div className="contact-field">
            <label htmlFor="contact-name">نام</label>
            <input
              id="contact-name"
              name="name"
              type="text"
              value={form.name}
              onChange={handleChange}
              placeholder="نام و نام خانوادگی"
              autoComplete="name"
            />
            {errors.name && (
              <span className="contact-error">{errors.name}</span>
            )}
          </div>

          <div className="contact-field">
            <label htmlFor="contact-email">ایمیل</label>
            <input
              id="contact-email"
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              placeholder="you@example.com"
              autoComplete="email"
              dir="ltr"
            />
            {errors.email && (
              <span className="contact-error">{errors.email}</span>
            )}
          </div>

          <div className="contact-field">
            <label htmlFor="contact-message">پیام</label>
            <textarea
              id="contact-message"
              name="message"
              rows={6}
              value={form.message}
              onChange={handleChange}
              placeholder="پیام خود را بنویسید…"
            />
            {errors.message && (
              <span className="contact-error">{errors.message}</span>
            )}
          </div>

          <button type="submit" className="contact-submit">
            ارسال پیام
          </button>

          {sent && (
            <p className="contact-success" role="status">
              پیام شما با موفقیت ثبت شد. سپاس از تماس شما!
            </p>
          )}
        </form>

        <aside className="contact-info">
          <h2>راه‌های ارتباطی</h2>
          <ul>
            <li>
              <span className="contact-info-label">ایمیل</span>
              <a href="mailto:info@chapter.dev" dir="ltr">
                info@chapter.dev
              </a>
            </li>
            <li>
              <span className="contact-info-label">تلفن</span>
              <a href="tel:+982112345678" dir="ltr">
                +98 21 1234 5678
              </a>
            </li>
            <li>
              <span className="contact-info-label">نشانی</span>
              <p>تهران، خیابان ولیعصر، پلاک ۱۲</p>
            </li>
            <li>
              <span className="contact-info-label">ساعت پاسخ‌گویی</span>
              <p>شنبه تا چهارشنبه، ۹ تا ۱۷</p>
            </li>
          </ul>
        </aside>
      </div>
    </section>
  )
}

export default ContactUs

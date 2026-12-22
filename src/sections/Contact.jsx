import { me } from '../data/portfolio'

const ext = { target: '_blank', rel: 'noreferrer' }

export default function Contact() {
  const send = (e) => {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    location.href = `mailto:${me.email}?subject=${encodeURIComponent('Portfolio enquiry from ' + f.get('name'))}&body=${encodeURIComponent(f.get('message') + '\n\nReply to: ' + f.get('email'))}`
  }
  return (
    <section id="contact" className="bg-navy px-6 py-24 text-white/80">
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2">
        <div>
          <h2 className="text-4xl font-semibold !text-white md:text-5xl">
            Let’s Work Together
          </h2>
          <p className="my-6 max-w-md text-lg">
            Hiring for a React or frontend role? Send me the details and let’s set up an
            interview.
          </p>
          <ul className="space-y-3 break-all">
            {[
              ['mailto:' + me.email, me.email],
              [me.linkedin, 'linkedin.com/in/tanushri-mishra'],
              [me.github, 'github.com/Tanushri24'],
            ].map(([h, t]) => (
              <li key={t}>
                <a className="underline-offset-4 hover:underline" href={h} {...ext}>
                  {t}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <form onSubmit={send} className="space-y-4">
          {[
            ['name', 'Your name', 'text'],
            ['email', 'Your email', 'email'],
          ].map(([n, l, t]) => (
            <input
              key={n}
              name={n}
              type={t}
              required
              aria-label={l}
              placeholder={l}
              className="field"
            />
          ))}
          <textarea
            name="message"
            rows="5"
            required
            aria-label="Message"
            placeholder="Message"
            className="field"
          />
          <button className="btn bg-white text-navy">Open email draft</button>
          <p className="text-sm">This opens your email app with the message filled in.</p>
        </form>
      </div>
    </section>
  )
}

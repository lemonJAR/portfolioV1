import Section from './Section'

const socials = [
  { label: 'GitHub', href: 'https://github.com/yourusername' },
  { label: 'LinkedIn', href: 'https://linkedin.com/in/yourusername' },
]

export default function Contact() {
  return (
    <Section id="contact" title="Get in touch">
      <p className="max-w-xl text-lg leading-relaxed">
        I'm open to new opportunities and collaborations. If you have a project in mind or
        just want to say hi, my inbox is always open.
      </p>

      <a
        href="mailto:you@example.com"
        className="mt-8 inline-block rounded-lg bg-indigo-600 px-6 py-3 font-semibold text-white shadow-sm transition hover:bg-indigo-700"
      >
        you@example.com
      </a>

      <ul className="mt-8 flex gap-6 text-sm font-semibold">
        {socials.map((social) => (
          <li key={social.label}>
            <a
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-600 hover:text-indigo-600"
            >
              {social.label}
            </a>
          </li>
        ))}
      </ul>
    </Section>
  )
}
import Section from '../components/Section'

export default function About() {
  return (
    <Section id="about" title="About me">
      <div className="max-w-3xl space-y-4 text-lg leading-relaxed">
        <p>
          My path started with a B.Tech in Information Technology and a full stack
          internship at QSpiders. I then built responsive interfaces at ACT T Connect, and
          now develop React applications and Node.js APIs at Techera Business Solutions.
        </p>
        <p>
          I like building things that stay easy to use and easy to extend: reusable
          components, sensible state management and fast pages. I work from UI/UX designs
          through to deployment, and I’m continuing to learn through an M.Tech in CSE and
          Generative AI tools.
        </p>
      </div>
    </Section>
  )
}

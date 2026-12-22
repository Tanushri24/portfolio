export default function Section({ id, title, children, tint }) {
  return (
    <section id={id} className={'px-6 py-20 md:py-28 ' + (tint ? 'bg-mist' : '')}>
      <div className="mx-auto max-w-6xl">
        <h2 className="mb-10 text-3xl font-semibold md:text-4xl">{title}</h2>
        {children}
      </div>
    </section>
  )
}

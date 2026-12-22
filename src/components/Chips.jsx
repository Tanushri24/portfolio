export default function Chips({ list }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {list.map((t) => (
        <li key={t} className="chip">
          {t}
        </li>
      ))}
    </ul>
  )
}

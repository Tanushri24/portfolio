const bar = (c, s) => <div className={'rounded-md ' + c} style={s} />
export default function Preview({ kind }) {
  const art = {
    dashboard: (
      <div className="grid h-full grid-cols-4 gap-2">
        {bar('bg-navy row-span-3')}
        {[1, 2, 3].map((i) => (
          <div key={i} className="rounded-md bg-white" />
        ))}
        <div className="col-span-3 row-span-2 space-y-2 rounded-md bg-white p-3">
          {[90, 70, 80].map((w) => (
            <div key={w}>{bar('h-2 bg-lav', { width: w + '%' })}</div>
          ))}
        </div>
      </div>
    ),
    chart: (
      <svg viewBox="0 0 200 90" className="h-full w-full rounded-md bg-navy p-2">
        <polyline
          fill="none"
          stroke="#b9b4f4"
          strokeWidth="3"
          points="0,70 25,58 45,66 75,35 100,48 130,24 155,38 200,8"
        />
      </svg>
    ),
    travel: (
      <svg viewBox="0 0 200 90" className="h-full w-full rounded-md bg-[#cfe0ff]">
        <circle cx="150" cy="26" r="13" fill="#fff" />
        <path d="M0 90 60 35 105 90Z" fill="#3d4fc4" />
        <path d="M60 90 130 45 200 90Z" fill="#14214a" />
      </svg>
    ),
    hospital: (
      <div className="grid h-full grid-cols-2 gap-2">
        <div className="grid place-items-center rounded-md bg-white text-6xl font-light text-blue">
          +
        </div>
        <div className="space-y-3 rounded-md bg-white p-4">
          {bar('h-3 bg-navy')}
          {bar('h-2 bg-lav')}
          {bar('h-2 w-2/3 bg-lav')}
        </div>
      </div>
    ),
  }
  return (
    <div aria-hidden="true" className="h-52 bg-gradient-to-br from-mist to-lav/60 p-6">
      <div className="h-full transition duration-500 group-hover:scale-105">
        {art[kind]}
      </div>
    </div>
  )
}

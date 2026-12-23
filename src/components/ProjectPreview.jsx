export default function ProjectPreview({ image, name }) {
  return (
    <div className="h-52 overflow-hidden bg-mist">
      <img
        src={image}
        alt={`Screenshot of ${name}`}
        loading="lazy"
        className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-105"
      />
    </div>
  )
}
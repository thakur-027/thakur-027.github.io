export default function AnimatedBackground() {
  return (
    <div className="fixed inset-0 pointer-events-none -z-10 overflow-hidden" aria-hidden="true">
      <div className="minecraft-sky" />
      <div className="minecraft-cloud minecraft-cloud-one" />
      <div className="minecraft-cloud minecraft-cloud-two" />
      <div className="minecraft-cloud minecraft-cloud-three" />
      <div className="minecraft-hill minecraft-hill-left" />
      <div className="minecraft-hill minecraft-hill-right" />
    </div>
  )
}

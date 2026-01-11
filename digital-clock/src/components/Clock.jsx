import { useEffect, useState } from "react"

function Clock() {
  const [currentTime, setCurrentTime] = useState(new Date())

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date())
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  const hours = currentTime.getHours()
  const displayHour = hours % 12 || 12
  const ampm = hours >= 12 ? "PM" : "AM"

  const format = (num) => num.toString().padStart(2, "0")

  const formatDate = (date) => {
    return date.toLocaleDateString(undefined, {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    })
  }

  return (
    <div className="digital-clock">
      <h1>Digital Clock</h1>

      <div className="time">
        {format(displayHour)}:
        {format(currentTime.getMinutes())}:
        {format(currentTime.getSeconds())} {ampm}
      </div>

      <div className="date">{formatDate(currentTime)}</div>
    </div>
  )
}

export default Clock

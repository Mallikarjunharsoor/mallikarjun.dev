import React, { useState, useEffect } from 'react'

const DateTime = () => {
  const [now, setNow] = useState(new Date())

  useEffect(() => {
    const timer = setInterval(() => {
      setNow(new Date())
    }, 60 * 1000) // update every minute

    return () => clearInterval(timer)
  }, [])

  // build formatted string like "Mon Mar 9 18:47"
  const weekday = now.toLocaleString('en-US', { weekday: 'short' })
  const month = now.toLocaleString('en-US', { month: 'short' })
  const day = now.getDate()
  const hours = String(now.getHours()).padStart(2, '0')
  const minutes = String(now.getMinutes()).padStart(2, '0')
  const formatted = `${weekday} ${month} ${day} ${hours}:${minutes}`

  return (
    <div>
      <p>{formatted}</p>
    </div>
  )
}

export default DateTime

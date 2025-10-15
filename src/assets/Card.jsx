import React from 'react'

function Card({color}) {
  return (
    <div className={`card  h-150 rounded-xl shadow hover:shadow-lg transition ${color}`}></div>
  )
}

export default Card
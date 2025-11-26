import React from 'react'
import players from '../players'
import Player from './Player'


const PlayersList = () => {
  return (
    <div>
      {
      players.map((players)=> < Player {...players} />)
      }
    </div>
  )
}

export default PlayersList

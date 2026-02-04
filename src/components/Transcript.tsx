import { useEffect, useState } from 'react'
import { socket } from '../lib/socket'

export function Transcript() {
  const [text, setText] = useState('')

  useEffect(() => {
    socket.on('live-transcript', (chunk: string) => {
      setText(prev => prev + ' ' + chunk)
    })

    return () => {
      socket.off('live-transcript')
    }
  }, [])

  return (
    <div>
      <h2>📝 Live Transcript</h2>
      <div style={{ whiteSpace: 'pre-wrap' }}>
        {text || 'Waiting for speech...'}
      </div>
    </div>
  )
}

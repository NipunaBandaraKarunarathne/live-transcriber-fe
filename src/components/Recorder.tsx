import { socket } from '../lib/socket'
import { useSpeechRecognition } from '../hooks/useSpeechRecognition'

export function Recorder() {
  const { start, stop } = useSpeechRecognition((text) => {
    socket.emit('transcription', text)
  })

  return (
    <div>
      <h2>🎤 Mobile Recorder</h2>
      <button onClick={start}>Start Recording</button>
      <button onClick={stop}>Stop</button>
    </div>
  )
}

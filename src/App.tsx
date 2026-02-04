import { Recorder } from './components/Recorder'
import { Transcript } from './components/Transcript'

export default function App() {
  return (
    <div style={{ padding: 20 }}>
      <h1>Live Voice Transcriber</h1>

      <Recorder />

      <hr />

      <Transcript />
    </div>
  )
}

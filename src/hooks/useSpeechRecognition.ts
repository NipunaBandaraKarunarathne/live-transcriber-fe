import { useRef } from 'react'

export function useSpeechRecognition(
  onText: (text: string) => void
) {
  const recognitionRef = useRef<any>(null)

  const start = () => {
    const SpeechRecognition =
      (window as any).SpeechRecognition ||
      (window as any).webkitSpeechRecognition

    if (!SpeechRecognition) {
      alert('Speech Recognition not supported')
      return
    }

    const recognition = new SpeechRecognition()
    recognition.continuous = true
    recognition.interimResults = true
    recognition.lang = 'en-US'

    recognition.onresult = (event: SpeechRecognitionEvent) => {
      let transcript = ''

      for (let i = event.resultIndex; i < event.results.length; i++) {
        transcript += event.results[i][0].transcript
      }

      onText(transcript)
    }

    recognition.start()
    recognitionRef.current = recognition
  }

  const stop = () => {
    recognitionRef.current?.stop()
  }

  return { start, stop }
}

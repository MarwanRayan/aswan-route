# Adding the real voice-over (Azure Shakir)

1. Generate 12 mp3 files from `voiceover/ssml/stopNN.ssml` (Azure Speech Studio > Audio Content Creation, voice ar-EG-ShakirNeural).
2. Name them `stop01.mp3` ... `stop12.mp3` and put them in `audio/ar/`.
3. Push. The Arabic audio guide plays the file when it exists; otherwise it falls back to the phone's built-in voice.
   (The same works for English: put files in `audio/en/`.)
Keep each file small (mono, 48 kbps is enough for speech).

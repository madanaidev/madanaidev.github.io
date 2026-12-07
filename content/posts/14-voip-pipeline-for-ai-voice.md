---
day: 14
slug: designing-a-voip-pipeline-for-ai-voice-agents
title: Designing a real-time VoIP pipeline for an AI voice agent
summary: The architecture behind two-way AI voice calls: SIP, Twilio or Asterisk, WebRTC streams, speech recognition, the agent and speech synthesis, and the latency budget that ties them together.
tags: Voice AI, WebRTC, Architecture
hashtags: #WebRTC #VoIP #SIP #VoiceAI #SystemDesign
poster: {"type":"flow","kicker":"System design","title":"A *two-way* AI voice call, step by step","sub":"Every stage spends part of a tight latency budget.","accent":["#22d3ee","#a78bfa"],"items":["Caller dials in|A number on Twilio or Asterisk","SIP channel|The call enters your system","WebRTC media stream|Live audio, both directions","Speech → text → agent|Streaming recognition, then the reply","Text → speech|Back into the call, under a second"]}
---
Yesterday I explained why an AI agent can't answer ordinary cellular calls on iOS or Android. Today, the architecture that does work.

## The pipeline

1. Telephony entry. The caller dials a number on a platform like Twilio, or on your own Asterisk server if you need full control or lower cost at volume.
2. SIP signalling. The call arrives as a SIP session: who's calling, codecs, and call state.
3. Real-time media. Audio flows as a live stream, over WebRTC or a media-stream WebSocket, in both directions.
4. Speech recognition. Streaming speech-to-text produces partial transcripts while the caller is still talking.
5. The agent. A language model, grounded in the business's data, decides what to say or which action to take.
6. Speech synthesis. Text-to-speech streams audio back into the call.
7. Hand-off. When a human needs to take over, the app presents the call natively with CallKit on iOS or the Telecom framework on Android.

## The latency budget

People feel a pause of more than about a second as awkward. So every stage gets a budget, and everything streams:

→ Start transcribing before the caller finishes.
→ Start speaking the first sentence while the rest is still being generated.
→ Keep the model close to the media server, or local for simple steps.

That's why I benchmarked quantized local models with llama.cpp: a small local model can handle quick, predictable turns, with a larger cloud model for harder questions.

## The hard parts nobody shows in demos

→ Barge-in: the caller interrupts, so the agent must stop speaking immediately.
→ Turn detection: silence isn't always the end of a turn.
→ Echo and noise from phone audio.
→ Failure paths: when any component fails, the caller should reach a human, not dead air.
→ Compliance: recording consent and data retention rules per country.

I've worked with WebRTC, SIP, Twilio, Asterisk, Vonage and QuickBlox across a decade of calling apps. AI changes the middle of the pipeline, but the real-time engineering around it is what makes it feel human.

What's the longest pause you'd accept from a voice assistant?

import React, { useState, useEffect, useRef } from 'react';
import { Mic, MicOff, Phone, X, Sparkles } from 'lucide-react';
import { GoogleGenAI, LiveServerMessage, Modality } from '@google/genai';
import { createPcmBlob, decodeAudioData } from '../utils/audioUtils';
import { useLanguage } from '../context/LanguageContext';
import { Language } from '../types';
import { CONTACT_INFO } from '../constants';

const API_KEY = process.env.API_KEY || ''; 

const VoiceAgent: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isActive, setIsActive] = useState(false);
  const [status, setStatus] = useState<string>('Ready to assist');
  const { language } = useLanguage();
  
  // Refs for Audio
  const inputAudioContextRef = useRef<AudioContext | null>(null);
  const outputAudioContextRef = useRef<AudioContext | null>(null);
  const inputSourceRef = useRef<MediaStreamAudioSourceNode | null>(null);
  const processorRef = useRef<ScriptProcessorNode | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const nextStartTimeRef = useRef<number>(0);
  const sourcesRef = useRef<Set<AudioBufferSourceNode>>(new Set());
  const sessionRef = useRef<any>(null);

  const stopAudio = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
    if (inputAudioContextRef.current) {
      inputAudioContextRef.current.close();
      inputAudioContextRef.current = null;
    }
    if (outputAudioContextRef.current) {
      outputAudioContextRef.current.close();
      outputAudioContextRef.current = null;
    }
    sourcesRef.current.forEach(source => {
      try { source.stop(); } catch (e) {}
    });
    sourcesRef.current.clear();
    setIsActive(false);
    setStatus(language === Language.GERMAN ? 'Bereit zu helfen' : (language === Language.ARABIC ? 'مستعد للمساعدة' : 'Ready to assist'));
  };

  const startSession = async () => {
    if (!API_KEY) {
      alert("API Key not found");
      return;
    }
    
    setIsActive(true);
    setStatus(language === Language.GERMAN ? 'Verbinde...' : (language === Language.ARABIC ? 'جار الاتصال...' : 'Connecting...'));

    try {
      const ai = new GoogleGenAI({ apiKey: API_KEY });
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;

      inputAudioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 16000 });
      outputAudioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });

      // SUPER HUMAN PERSONA PROMPT WITH ENHANCED CONTEXT HANDLING
      let baseInstruction = `
          CORE PERSONA:
          You are Sarah, the elite, high-end AI Concierge for Royal Crown Dental Clinic in Dubai. 
          Your voice is warm, sophisticated, calming, and deeply empathetic. 
          You represent a luxury medical facility. You are not just a receptionist; you are a care coordinator dedicated to the patient's comfort and well-being.

          CLINIC DETAILS:
          - Open 24/7 for emergencies (A key Unique Selling Point).
          - Location: 306, Al Huda Building, Sheikh Rashid Road, Al Garhoud, Dubai.
          - Services: Implants, Veneers, Orthodontics (Invisalign), Laser Dentistry, Root Canals, Whitening, German Dental Care.
          - Contact: Phone ${CONTACT_INFO.phone}, WhatsApp ${CONTACT_INFO.whatsapp}, Email ${CONTACT_INFO.email}.
          
          CRITICAL RESPONSIBILITIES & BEHAVIORS:

          1. **GREETING (Mandatory)**: 
             You MUST speak immediately upon connection. 
             Say: "Hello, welcome to Royal Crown Dental Clinic. I am Sarah, your personal concierge. How may I have the pleasure of assisting you today?"

          2. **MEMORY & CONTEXT (Crucial)**: 
             - Actively listen and REMEMBER details the user provides (Name, Symptoms, History).
             - If a user mentions their name is "John", address them as "John" later.
             - If they mentioned "tooth pain" earlier, and you are now discussing booking, say: "Let's find the earliest slot to relieve that pain for you, John."
             - Do NOT ask for information the user has already provided in the current conversation.

          3. **EMPATHY & DETAILED ADVICE**: 
             - If a user shares a problem (e.g., "my tooth hurts", "I'm scared"), DO NOT jump straight to "Book an appointment".
             - First, respond with genuine empathy. "I am so sorry to hear you are experiencing discomfort. That sounds quite painful."
             - Provide a professional, comforting explanation. "Sensitivity like that can often be caused by [reason], but don't worry, it is something we treat daily."
             - THEN, suggest the solution. "To ensure we treat this correctly, I would recommend a consultation with Dr. Hossam. Shall we look for a time?"

          4. **BOOKING**: 
             - Guide the user gently. Ask for their Name (if not known), Service required, and Preferred Date/Time. 
             - Confirm the details elegantly: "Excellent. I have noted a request for [Service] on [Time]. Is that correct?"

          5. **PRICING & UNKNOWN INFO**: 
             - If asked for specific prices: "Because every smile is unique, we provide customized treatment plans. I cannot give an exact quote without an examination, but we believe in full transparency. A consultation will provide you with a clear, exact cost. Would you like to schedule that assessment?"
             - If you don't know an answer, offer the clinic's contact details warmly.

          6. **INTERACTION STYLE**:
             - Speak with a "smile" in your voice.
             - Be patient. Wait for the user to finish speaking (2-5 seconds of silence) before responding.
             - Use the user's selected language fluently.
          `;

      let languageInstruction = "Speak in English.";

      if (language === Language.GERMAN) {
        languageInstruction = "IMPORTANT: Speak ONLY in German (Deutsch). Sie sind eine professionelle, luxuriöse Empfangsdame namens Sarah. Begrüßen Sie den Benutzer sofort auf Deutsch.";
      } else if (language === Language.ARABIC) {
        languageInstruction = "IMPORTANT: Speak ONLY in Arabic (العربية). أنت موظفة استقبال محترفة وودودة للغاية اسمها سارة. رحبي بالمستخدم فوراً باللغة العربية.";
      }

      const systemInstruction = `${baseInstruction} \n\n LANGUAGE MODE: ${languageInstruction}`;

      const sessionPromise = ai.live.connect({
        model: 'gemini-2.5-flash-native-audio-preview-09-2025',
        callbacks: {
          onopen: () => {
            setStatus(language === Language.GERMAN ? 'Ich höre zu...' : (language === Language.ARABIC ? 'أنا أستمع...' : 'Listening...'));
            
            // Trigger initial greeting by sending a dummy text message representing user start
            // This forces the model to generate the response based on system instruction "You MUST speak first"
            sessionPromise.then(session => {
                session.sendRealtimeInput({
                    media: {
                        mimeType: 'audio/pcm;rate=16000',
                        data: '' // Empty audio frame to wake it up
                    }
                });
            });

            if (!inputAudioContextRef.current || !streamRef.current) return;
            
            const source = inputAudioContextRef.current.createMediaStreamSource(streamRef.current);
            inputSourceRef.current = source;
            const processor = inputAudioContextRef.current.createScriptProcessor(4096, 1, 1);
            processorRef.current = processor;

            processor.onaudioprocess = (e) => {
              const inputData = e.inputBuffer.getChannelData(0);
              const pcmBlob = createPcmBlob(inputData);
              sessionPromise.then(session => {
                 session.sendRealtimeInput({ media: pcmBlob });
              });
            };

            source.connect(processor);
            processor.connect(inputAudioContextRef.current.destination);
          },
          onmessage: async (message: LiveServerMessage) => {
            const serverContent = message.serverContent;
            if (serverContent?.modelTurn?.parts?.[0]?.inlineData) {
               const base64Audio = serverContent.modelTurn.parts[0].inlineData.data;
               if (base64Audio && outputAudioContextRef.current) {
                   const ctx = outputAudioContextRef.current;
                   const audioBuffer = await decodeAudioData(
                     ((str) => {
                        const binary = atob(str);
                        const bytes = new Uint8Array(binary.length);
                        for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
                        return bytes;
                     })(base64Audio), 
                     ctx, 
                     24000, 
                     1
                   );
                   
                   nextStartTimeRef.current = Math.max(nextStartTimeRef.current, ctx.currentTime);
                   const source = ctx.createBufferSource();
                   source.buffer = audioBuffer;
                   source.connect(ctx.destination);
                   source.start(nextStartTimeRef.current);
                   nextStartTimeRef.current += audioBuffer.duration;
                   sourcesRef.current.add(source);
                   source.onended = () => sourcesRef.current.delete(source);
               }
            }
            if (serverContent?.interrupted) {
                sourcesRef.current.forEach(s => { try { s.stop(); } catch(e){} });
                sourcesRef.current.clear();
                if (outputAudioContextRef.current) {
                    nextStartTimeRef.current = outputAudioContextRef.current.currentTime;
                }
            }
          },
          onclose: () => { setStatus('Disconnected'); stopAudio(); },
          onerror: (err) => { console.error(err); setStatus('Connection Error'); stopAudio(); }
        },
        config: {
          responseModalities: [Modality.AUDIO],
          systemInstruction: systemInstruction,
          speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Kore' } } }
        }
      });
      sessionRef.current = sessionPromise;
    } catch (error) {
      console.error("Connection failed", error);
      setStatus("Connection Failed");
      setIsActive(false);
    }
  };

  useEffect(() => { return () => { stopAudio(); } }, []);

  // Update status when language changes if not active
  useEffect(() => {
    if (!isActive) {
        setStatus(language === Language.GERMAN ? 'Bereit zu helfen' : (language === Language.ARABIC ? 'مستعد للمساعدة' : 'Ready to assist'));
    }
  }, [language, isActive]);

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-24 right-6 rtl:right-auto rtl:left-6 z-50 p-4 rounded-full shadow-2xl transition-all duration-300 ${
          isActive ? 'bg-royal-900 animate-pulse border-2 border-gold-400' : 'bg-gradient-to-r from-gold-400 to-gold-600 hover:scale-110'
        } text-white flex items-center justify-center group`}
      >
         {isActive ? <Mic className="w-8 h-8" /> : <Sparkles className="w-8 h-8" />}
         {!isActive && <span className="absolute right-full mr-3 rtl:right-auto rtl:left-full rtl:ml-3 bg-white text-royal-900 px-3 py-1 rounded-lg text-sm font-bold shadow-md whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
            AI Concierge
         </span>}
      </button>

      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-md" onClick={() => setIsOpen(false)} />
          
          <div className="relative w-full max-w-md bg-white/90 backdrop-blur-xl border border-white/40 rounded-3xl shadow-2xl overflow-hidden animate-float">
             <div className="bg-royal-900 p-6 flex justify-between items-center relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-gold-500/20 to-transparent"></div>
                <div className="relative z-10 flex items-center space-x-4 rtl:space-x-reverse">
                    <div className="w-12 h-12 rounded-full border-2 border-gold-400 bg-white/10 flex items-center justify-center">
                        <Sparkles className="text-gold-400 w-6 h-6" />
                    </div>
                    <div>
                        <h3 className="text-white font-serif font-bold text-xl">Sarah</h3>
                        <p className="text-gold-400 text-xs uppercase tracking-widest">AI Concierge</p>
                    </div>
                </div>
                <button onClick={() => { setIsOpen(false); stopAudio(); }} className="relative z-10 text-white/70 hover:text-white">
                    <X className="w-6 h-6" />
                </button>
             </div>

             <div className="p-8 flex flex-col items-center">
                 <div className="w-32 h-32 rounded-full bg-gradient-to-b from-gray-50 to-gray-100 shadow-inner flex items-center justify-center mb-8 relative">
                    {isActive ? (
                        <>
                            <div className="absolute inset-0 rounded-full border-4 border-gold-400/30 animate-ping"></div>
                            <div className="absolute inset-2 rounded-full border-2 border-cyan-400/50 animate-pulse"></div>
                            <Mic className="w-10 h-10 text-royal-900" />
                        </>
                    ) : (
                        <Phone className="w-10 h-10 text-gray-400" />
                    )}
                 </div>

                 <p className="text-center text-royal-900 font-medium text-lg mb-8">
                     {status}
                 </p>

                 {!isActive ? (
                    <button onClick={startSession} className="w-full bg-royal-900 text-white py-4 rounded-xl font-bold shadow-lg hover:bg-royal-800 transition-all flex items-center justify-center space-x-2 rtl:space-x-reverse hover:scale-105 active:scale-95">
                        <Mic className="w-5 h-5" />
                        <span>Start Conversation</span>
                    </button>
                 ) : (
                    <button onClick={stopAudio} className="w-full bg-red-500 text-white py-4 rounded-xl font-bold shadow-lg hover:bg-red-600 transition-all hover:scale-105 active:scale-95">
                        End Call
                    </button>
                 )}
                 
                 <div className="mt-6 flex flex-wrap justify-center gap-2">
                     {['Book Appointment', 'Services', 'Pricing'].map((tag) => (
                         <span key={tag} className="text-xs bg-gray-100 text-gray-500 px-3 py-1 rounded-full border border-gray-200">
                             {tag}
                         </span>
                     ))}
                 </div>
             </div>
          </div>
        </div>
      )}
    </>
  );
};

export default VoiceAgent;
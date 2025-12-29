'use client';

import { useState, useEffect, ChangeEvent, FormEvent } from 'react';
import emailjs from '@emailjs/browser';

type Props = {
  onUnlock: () => void;
};

export default function SecurityGate({ onUnlock }: Props) {
  const [form, setForm] = useState({ name: '', company: '', email: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  const [step, setStep] = useState(0); 
  
  const [glitchText, setGlitchText] = useState("IDENTITY VERIFICATION");
  const [logs, setLogs] = useState<string[]>([]);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);


  const HR_QUESTION = "SELECT PRIMARY METRIC FOR RECRUITMENT:";
  const OPTIONS = [
    { id: 'A', text: '100% CODE / 0% PERSONALITY', correct: false },
    { id: 'B', text: 'ADAPTABILITY & VISION', correct: true }, 
    { id: 'C', text: 'LOWEST POSSIBLE SALARY', correct: false }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      const chars = "!@#$%^&*()_+-=[]{}|;:,.<>?/";
      if (Math.random() > 0.9) {
        setGlitchText(
          "IDENTITY VERIFICATION".split('').map(char => 
            Math.random() > 0.8 ? chars[Math.floor(Math.random() * chars.length)] : char
          ).join('')
        );
        setTimeout(() => setGlitchText("IDENTITY VERIFICATION"), 100);
      }
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (step === 2) {
      const bootSequence = [
        selectedAnswer ? "ANALYZING PSYCHOMETRIC PROFILE..." : "GUEST PROTOCOL INITIATED...",
        selectedAnswer ? "VALUES ALIGNED." : "ANONYMOUS ACCESS GRANTED.",
        "DECRYPTING NEURAL ARCHIVE...",
        "LOADING ASSETS [||||||||||] 100%",
        "ESTABLISHING SECURE UPLINK...",
        "WELCOME, COMMANDER."
      ];

      let delay = 0;
      bootSequence.forEach((log, index) => {
        delay += 500; 
        setTimeout(() => {
          setLogs(prev => [...prev, log]);
        }, delay);
      });

      setTimeout(() => {
        onUnlock();
      }, 3500);
    }
  }, [step, onUnlock, selectedAnswer]);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleOptionClick = (option: { id: string, text: string, correct: boolean }) => {
    setSelectedAnswer(option.text);
    if (!option.correct) {
      setError('ACCESS DENIED: INCOMPATIBLE VALUES DETECTED.');
      setTimeout(() => setError(''), 2000); 
    } else {
      setError('');
    }
  };


  const handleGuestAccess = () => {
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      setStep(2); 
    }, 1000);
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!selectedAnswer) {
      setError('ERROR: SELECTION REQUIRED');
      return;
    }
    const isCorrect = OPTIONS.find(o => o.text === selectedAnswer)?.correct;
    if (!isCorrect) {
      setError('ACCESS DENIED: INCOMPATIBLE VALUES DETECTED.');
      return;
    }

    setLoading(true);

    const serviceID = 'service_2d3rjhk'; 
    const templateID = 'template_ho2409v';
    const publicKey = 'Fu0SmAy79QoC7KMFu';

    const templateParams = {
      from_name: form.name,
      company: form.company,
      reply_to: form.email,
      message: `Access Granted. Selected Value: ${selectedAnswer}`
    };

    emailjs.send(serviceID, templateID, templateParams, publicKey)
      .then(() => {
        setLoading(false);
        setStep(2); 
      }, (err) => {
        console.error('FAILED...', err);
        setLoading(false);
        setStep(2); 
      });
  };

  if (step === 0) {
    return (
      <div className="fixed inset-0 z-[999] bg-black flex flex-col items-center justify-center font-mono select-none">
        <div className="cyber-grid absolute inset-0 opacity-20 pointer-events-none"></div>
        <div className="z-10 text-center space-y-6 max-w-2xl px-4">
          <div className="inline-block border border-red-500/50 bg-red-900/10 py-1 px-4 text-red-500 tracking-[0.3em] text-xs backdrop-blur-md animate-pulse">
            ⚠️ RESTRICTED AREA ⚠️
          </div>
          <h1 className="text-5xl md:text-7xl font-black text-white tracking-tighter mix-blend-difference">
            ACCESS<br/>DENIED
          </h1>
          <p className="text-gray-400 text-sm leading-relaxed max-w-lg mx-auto">
            Encrypted portfolio of <span className="text-alien-cyan font-bold">Marouane Kreker</span>. 
            <br/>Authentication required.
          </p>
          <button 
            onClick={() => setStep(1)}
            className="mt-8 px-8 py-3 border border-alien-cyan/50 text-alien-cyan hover:bg-alien-cyan hover:text-black transition-all duration-300 tracking-[0.2em] uppercase text-sm font-bold"
          >
            [ Initialize ]
          </button>
        </div>
      </div>
    );
  }

  if (step === 1) {
    return (
      <div className="fixed inset-0 z-[999] bg-black flex items-center justify-center font-mono p-4 overflow-y-auto">
        <div className="absolute inset-0 bg-gradient-to-b from-gray-900 to-black pointer-events-none"></div>
        <div className="cyber-grid absolute inset-0 opacity-20 pointer-events-none"></div>

        <div className="relative w-full max-w-[500px] z-20 my-10">
          <div className="scan-line"></div>
          <div 
            className="bg-black/90 backdrop-blur-xl border border-gray-800 p-8 relative shadow-2xl shadow-cyan-900/20"
            style={{ clipPath: 'polygon(20px 0, 100% 0, 100% calc(100% - 20px), calc(100% - 20px) 100%, 0 100%, 0 20px)' }}
          >
            <h2 className="text-2xl text-alien-cyan font-bold mb-6 tracking-widest text-center border-b border-gray-800 pb-4">
              {glitchText}
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              {['name', 'company', 'email'].map((field) => (
                <div key={field} className="relative group">
                  <input
                    name={field}
                    onChange={handleChange}
                    className="w-full bg-gray-900/50 border border-gray-700 text-cyan-100 p-3 pl-4 focus:border-alien-cyan focus:bg-gray-800 outline-none transition-all placeholder:text-gray-600 text-xs tracking-wide uppercase"
                    placeholder={`ENTER ${field}...`}
                    autoComplete="off"
                  />
                </div>
              ))}

              <div className="pt-4 border-t border-gray-800 mt-6">
                <label className="text-[10px] text-alien-cyan/70 font-bold tracking-widest mb-3 block text-center">
                  {HR_QUESTION}
                </label>
                
                <div className="space-y-2">
                  {OPTIONS.map((option) => (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => handleOptionClick(option)}
                      className={`w-full py-3 px-4 text-xs font-bold tracking-widest border transition-all duration-200 uppercase flex justify-between items-center group
                        ${selectedAnswer === option.text 
                          ? (option.correct ? 'bg-alien-cyan text-black border-alien-cyan' : 'bg-red-500 text-black border-red-500')
                          : 'bg-black border-gray-700 text-gray-400 hover:border-alien-cyan hover:text-alien-cyan'}
                      `}
                    >
                      <span>[{option.id}] {option.text}</span>
                      {selectedAnswer === option.text && <span className="animate-pulse">●</span>}
                    </button>
                  ))}
                </div>
              </div>

              {error && <p className="text-red-500 text-xs text-center animate-pulse pt-2">{error}</p>}

     
              <button
                type="submit"
                disabled={loading || !selectedAnswer}
                className="w-full py-4 mt-4 bg-cyan-900/20 border border-alien-cyan/50 text-alien-cyan hover:bg-alien-cyan hover:text-black font-bold tracking-[0.2em] transition-all uppercase text-sm disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? 'PROCESSING...' : 'UNLOCK SYSTEM'}
              </button>

           
              <div className="text-center pt-4">
                 <button 
                   type="button"
                   onClick={handleGuestAccess}
                   className="text-[10px] text-gray-500 hover:text-white uppercase tracking-widest border-b border-transparent hover:border-white transition-all pb-1"
                 >
                   [ Bypass Authentication ]
                 </button>
              </div>

            </form>
          </div>
        </div>
      </div>
    );
  }


  return (
    <div className="fixed inset-0 z-[999] bg-black flex flex-col items-center justify-center font-mono p-10">
      <div className="cyber-grid absolute inset-0 opacity-50 animate-pulse"></div>
      
      <div className="z-10 w-full max-w-md space-y-4">
        <h1 className="text-green-500 text-4xl font-bold tracking-widest mb-8 border-b border-green-500/50 pb-4 animate-pulse">
          ACCESS GRANTED
        </h1>
        
        <div className="space-y-2 font-mono text-xs md:text-sm h-64 overflow-hidden flex flex-col justify-end">
           {logs.map((log, i) => (
             <div key={i} className="text-green-400/80 tracking-wider animate-pulse">
               {`> ${log}`}
             </div>
           ))}
           <div className="w-2 h-4 bg-green-500 animate-ping"></div>
        </div>
      </div>
    </div>
  );
}
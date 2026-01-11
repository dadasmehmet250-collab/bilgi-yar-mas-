
import React, { useState, useEffect } from 'react';
import { RoundType, Team, Question } from './types';
import { ROUNDS } from './constants';
import { fetchQuestions } from './services/geminiService';
import ScoreBoard from './components/ScoreBoard';

const App: React.FC = () => {
  const [currentRound, setCurrentRound] = useState<RoundType>(RoundType.INTRO);
  const [teams, setTeams] = useState<Team[]>([
    { id: 'a', name: 'Alp Arslan', color: 'bg-blue-500', emoji: '🔵', scores: {}, totalScore: 0 },
    { id: 'b', name: 'Bilim Avcıları', color: 'bg-red-500', emoji: '🔴', scores: {}, totalScore: 0 },
    { id: 'c', name: 'Cumhuriyet Gücü', color: 'bg-green-500', emoji: '🟢', scores: {}, totalScore: 0 },
    { id: 'd', name: 'Dinamik Nesil', color: 'bg-yellow-500', emoji: '🟡', scores: {}, totalScore: 0 },
  ]);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [timer, setTimer] = useState(0);
  const [revealCountdown, setRevealCountdown] = useState<number | null>(null);
  const [isQuestionActive, setIsQuestionActive] = useState(false);
  const [teamAnswers, setTeamAnswers] = useState<Record<string, string | null>>({});
  const [activeTeamId, setActiveTeamId] = useState<string | null>(null);
  const [showAnswer, setShowAnswer] = useState(false);
  const [risks, setRisks] = useState<Record<string, number>>({});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const init = async () => {
      setLoading(true);
      const q = await fetchQuestions();
      setQuestions(q);
      setLoading(false);
    };
    init();
  }, []);

  // Main Question Timer
  useEffect(() => {
    let interval: any;
    if (isQuestionActive && timer > 0) {
      interval = setInterval(() => {
        setTimer(t => t - 1);
      }, 1000);
    } else if (timer === 0 && isQuestionActive) {
      setIsQuestionActive(false);
      triggerRevealDelay();
    }
    return () => clearInterval(interval);
  }, [isQuestionActive, timer]);

  // Reveal Countdown Timer (1 minute delay)
  useEffect(() => {
    let interval: any;
    if (revealCountdown !== null && revealCountdown > 0) {
      interval = setInterval(() => {
        setRevealCountdown(prev => (prev !== null ? prev - 1 : null));
      }, 1000);
    } else if (revealCountdown === 0) {
      setShowAnswer(true);
      setRevealCountdown(null);
    }
    return () => clearInterval(interval);
  }, [revealCountdown]);

  const handleScoreUpdate = (teamId: string, amount: number) => {
    setTeams(prev => prev.map(t => {
      if (t.id === teamId) {
        const roundScores = { ...t.scores, [currentRound]: (t.scores[currentRound] || 0) + amount };
        return { ...t, scores: roundScores, totalScore: t.totalScore + amount };
      }
      return t;
    }));
  };

  const triggerRevealDelay = () => {
    setIsQuestionActive(false);
    setRevealCountdown(60); // 1 minute delay as requested
  };

  const skipRevealDelay = () => {
    setRevealCountdown(null);
    setShowAnswer(true);
  };

  const startQuestion = () => {
    setShowAnswer(false);
    setRevealCountdown(null);
    setTeamAnswers({});
    setActiveTeamId(null);
    setTimer(ROUNDS[currentRound].timePerQuestion);
    setIsQuestionActive(true);
  };

  const selectAnswerForTeam = (teamId: string, answer: string) => {
    if (showAnswer || revealCountdown !== null) return;
    setTeamAnswers(prev => ({ ...prev, [teamId]: answer }));
  };

  const nextQuestion = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
      setShowAnswer(false);
      setRevealCountdown(null);
      setTeamAnswers({});
      setActiveTeamId(null);
    } else {
      const roundOrder = [RoundType.INTRO, RoundType.RAPID_FIRE, RoundType.TEAM_SELECT, RoundType.BUZZER, RoundType.RISK_IT, RoundType.FINALE];
      const nextIdx = roundOrder.indexOf(currentRound) + 1;
      if (nextIdx < roundOrder.length) {
        setCurrentRound(roundOrder[nextIdx]);
        setCurrentQuestionIndex(0);
        setTeamAnswers({});
        setActiveTeamId(null);
      }
    }
  };

  const currentQuestion = questions[currentQuestionIndex];
  const roundConfig = ROUNDS[currentRound];

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-amber-500 mb-4"></div>
        <p className="text-xl font-medium animate-pulse">2025-2026 Müfredatı Yükleniyor...</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      <header className="flex flex-col md:flex-row items-center justify-between mb-8 gap-6 bg-slate-800/40 p-6 rounded-3xl border border-slate-700 shadow-xl">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-amber-500 rounded-2xl shadow-lg shadow-amber-500/20">
            <svg className="w-8 h-8 text-slate-900" fill="currentColor" viewBox="0 0 20 20"><path d="M10.394 2.827a1 1 0 00-.788 0l-7 3a1 1 0 000 1.846l7 3a1 1 0 00.788 0l7-3a1 1 0 000-1.846l-7-3zM3.11 8.11V11a2 2 0 002 2h10a2 2 0 002-2V8.11L10.5 11.25l-7.39-3.14z"/></svg>
          </div>
          <div>
            <h1 className="text-3xl font-black text-white tracking-tight uppercase">Bilgi Yarışması</h1>
            <p className="text-slate-400 font-semibold tracking-wider text-sm">MEB 2025-2026 MÜFREDATI</p>
          </div>
        </div>

        <div className="flex gap-4">
          <button 
            onClick={() => window.location.reload()}
            className="px-4 py-2 rounded-xl bg-slate-700 hover:bg-slate-600 font-bold transition-all text-sm border border-slate-600"
          >
            Sıfırla
          </button>
          <div className="flex items-center px-4 py-2 bg-slate-900/50 rounded-xl border border-slate-700">
            <span className="text-amber-400 font-black text-xl mr-2">#{currentQuestionIndex + 1}</span>
            <span className="text-slate-400 font-bold text-xs uppercase tracking-widest">Soru</span>
          </div>
        </div>
      </header>

      <main className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-gradient-to-br from-indigo-600 to-indigo-800 rounded-3xl p-8 shadow-2xl relative overflow-hidden">
            <div className="relative z-10">
              <span className="inline-block px-3 py-1 bg-white/20 rounded-full text-xs font-bold tracking-widest uppercase mb-4">
                {roundConfig.type}
              </span>
              <h2 className="text-4xl font-black mb-4">{roundConfig.title}</h2>
              <p className="text-indigo-100 text-lg mb-6 leading-relaxed italic font-medium">
                "{roundConfig.hostScript}"
              </p>
              <div className="flex gap-4">
                <button 
                  onClick={startQuestion}
                  disabled={isQuestionActive || revealCountdown !== null}
                  className="px-8 py-3 bg-white text-indigo-700 rounded-2xl font-black shadow-lg hover:scale-105 transition-all disabled:opacity-50"
                >
                  YENİ SORU
                </button>
              </div>
            </div>
          </div>

          {(isQuestionActive || showAnswer || revealCountdown !== null) && currentQuestion && (
            <div className="bg-slate-800 rounded-3xl p-8 border border-slate-700 shadow-2xl animate-in slide-in-from-bottom-4 duration-500">
              <div className="flex justify-between items-start mb-8">
                <div className="flex-1">
                   <span className="px-3 py-1 bg-amber-500/10 text-amber-500 rounded-lg text-sm font-bold border border-amber-500/20 mb-3 inline-block">
                    {currentQuestion.category} • {currentQuestion.difficulty}
                  </span>
                  <h3 className="text-3xl font-bold text-white leading-tight">
                    {currentQuestion.text}
                  </h3>
                </div>
                {timer > 0 && isQuestionActive && (
                  <div className={`flex flex-col items-center justify-center w-20 h-20 rounded-2xl border-4 ${timer < 5 ? 'border-red-500 animate-pulse text-red-500' : 'border-amber-500 text-amber-500'} font-black text-3xl bg-slate-900/50`}>
                    {timer}
                  </div>
                )}
                {revealCountdown !== null && (
                   <div className="flex flex-col items-center justify-center w-20 h-20 rounded-2xl border-4 border-indigo-500 text-indigo-400 font-black text-3xl bg-indigo-900/30 animate-pulse">
                    {revealCountdown}
                  </div>
                )}
              </div>

              {/* Contestant Selection Panel */}
              {isQuestionActive && (
                <div className="mb-8 p-4 bg-slate-900/50 rounded-2xl border border-slate-700 flex flex-wrap gap-4 items-center justify-center">
                  <p className="w-full text-center text-slate-500 font-bold uppercase tracking-widest text-xs mb-2">Cevap Girişi Yapılacak Takımı Seçin:</p>
                  {teams.map(team => (
                    <button
                      key={team.id}
                      onClick={() => setActiveTeamId(team.id)}
                      className={`flex items-center gap-2 px-4 py-2 rounded-xl font-bold transition-all border-2 ${
                        activeTeamId === team.id 
                          ? `${team.color.replace('bg-', 'border-')} ring-2 ring-white/20 bg-slate-700` 
                          : 'border-transparent bg-slate-800 hover:bg-slate-700'
                      }`}
                    >
                      <span>{team.emoji}</span>
                      <span>{team.name}</span>
                      {teamAnswers[team.id] && <span className="ml-2 text-green-400">✓</span>}
                    </button>
                  ))}
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {currentQuestion.options.map((option, idx) => {
                  const teamsWhoSelected = teams.filter(t => teamAnswers[t.id] === option);
                  return (
                    <button
                      key={idx}
                      disabled={showAnswer || revealCountdown !== null || (!activeTeamId && isQuestionActive)}
                      onClick={() => activeTeamId && selectAnswerForTeam(activeTeamId, option)}
                      className={`relative p-6 rounded-2xl text-left font-bold border-2 transition-all min-h-[80px] group ${
                        showAnswer 
                          ? option === currentQuestion.correctAnswer 
                            ? 'bg-green-500/20 border-green-500 text-green-400 scale-[1.02] shadow-[0_0_20px_rgba(34,197,94,0.3)]' 
                            : teamsWhoSelected.length > 0
                              ? 'bg-red-500/20 border-red-500 text-red-400'
                              : 'bg-slate-900/50 border-slate-700/50 text-slate-500'
                          : revealCountdown !== null
                            ? teamsWhoSelected.length > 0
                               ? 'bg-indigo-500/10 border-indigo-500/30 text-indigo-300'
                               : 'bg-slate-900/30 border-slate-800 text-slate-600'
                            : activeTeamId && isQuestionActive
                              ? 'bg-slate-900 border-slate-700 hover:border-amber-500 hover:bg-slate-800 text-slate-300'
                              : 'bg-slate-900/30 border-slate-800 text-slate-500'
                      }`}
                    >
                      <div className="flex items-center">
                        <span className="inline-block w-8 h-8 rounded-lg bg-black/20 text-center leading-8 mr-4 text-amber-400">
                          {String.fromCharCode(65 + idx)}
                        </span>
                        <span className="text-xl">{option}</span>
                      </div>
                      
                      {/* Team Badges on Option */}
                      <div className="absolute top-2 right-2 flex gap-1">
                        {teamsWhoSelected.map(t => (
                          <div key={t.id} title={t.name} className={`w-8 h-8 rounded-full ${t.color} flex items-center justify-center text-white text-xs border-2 border-slate-900 shadow-lg animate-in zoom-in`}>
                            {t.emoji}
                          </div>
                        ))}
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="mt-10 pt-8 border-t border-slate-700 flex flex-col items-center gap-6">
                {isQuestionActive ? (
                  <button 
                    onClick={triggerRevealDelay}
                    className="px-12 py-4 bg-amber-500 text-slate-900 rounded-2xl font-black shadow-xl hover:scale-105 active:scale-95 transition-all"
                  >
                    SÜREYİ DURDUR & BEKLETMEYE AL
                  </button>
                ) : revealCountdown !== null ? (
                  <div className="text-center space-y-4">
                    <p className="text-indigo-400 font-bold uppercase tracking-[0.2em] animate-pulse">Cevap 1 Dakika İçinde Açıklanacak...</p>
                    <button 
                      onClick={skipRevealDelay}
                      className="px-8 py-3 bg-indigo-500/20 text-indigo-400 border border-indigo-500/30 rounded-xl font-bold hover:bg-indigo-500/40 transition-all"
                    >
                      BEKLEMEDEN AÇIKLA
                    </button>
                  </div>
                ) : showAnswer && (
                  <div className="w-full flex flex-col items-center gap-6">
                    <div className="p-4 bg-indigo-500/10 border border-indigo-500/20 rounded-2xl w-full text-center">
                      <p className="text-indigo-400 font-bold mb-2 uppercase tracking-widest text-xs">Puan Durumu Kontrolü</p>
                      <div className="flex flex-wrap justify-center gap-3">
                        {teams.map(team => {
                           const isCorrect = teamAnswers[team.id] === currentQuestion.correctAnswer;
                           const hasAnswered = !!teamAnswers[team.id];
                           return (
                             <div key={team.id} className={`px-4 py-2 rounded-xl flex items-center gap-3 border ${hasAnswered ? (isCorrect ? 'bg-green-500/10 border-green-500/50 text-green-400' : 'bg-red-500/10 border-red-500/50 text-red-400') : 'bg-slate-800 border-slate-700 text-slate-500 opacity-50'}`}>
                               <span className="font-bold">{team.emoji} {team.name}</span>
                               <div className="flex gap-1">
                                  <button onClick={() => handleScoreUpdate(team.id, 10)} className="w-6 h-6 bg-green-500 text-slate-900 rounded flex items-center justify-center text-xs font-black">+</button>
                                  <button onClick={() => handleScoreUpdate(team.id, -10)} className="w-6 h-6 bg-red-500 text-white rounded flex items-center justify-center text-xs font-black">-</button>
                               </div>
                             </div>
                           );
                        })}
                      </div>
                    </div>
                    <button 
                      onClick={nextQuestion}
                      className="px-12 py-4 bg-slate-700 text-white rounded-2xl font-black border border-slate-600 hover:bg-slate-600 transition-all"
                    >
                      SONRAKİ ADIM
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}

          {currentRound === RoundType.RISK_IT && !isQuestionActive && !showAnswer && revealCountdown === null && (
            <div className="bg-slate-800 rounded-3xl p-8 border border-slate-700 shadow-2xl">
              <h3 className="text-3xl font-black text-center mb-8 text-amber-500 uppercase tracking-tighter">🔥 RİSKİNİ BELİRLE</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {teams.map(team => (
                  <div key={team.id} className="bg-slate-900 p-6 rounded-2xl border border-slate-700">
                    <div className="flex items-center gap-3 mb-4">
                      <span className="text-3xl">{team.emoji}</span>
                      <h4 className="font-bold text-xl">{team.name}</h4>
                    </div>
                    <div className="flex justify-between items-center mb-4 text-sm font-bold">
                      <span className="text-slate-400">MEVCUT PUAN</span>
                      <span className="text-amber-400 text-lg">{team.totalScore}</span>
                    </div>
                    <input 
                      type="number" 
                      placeholder="Risk Edilecek Puan..."
                      className="w-full bg-slate-800 border border-slate-600 p-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 font-black text-2xl text-amber-400 placeholder:text-slate-600"
                      onChange={(e) => setRisks(prev => ({ ...prev, [team.id]: parseInt(e.target.value) }))}
                    />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="lg:col-span-1 space-y-6">
          <ScoreBoard teams={teams} />
          
          <div className="bg-slate-800/50 p-6 rounded-3xl border border-slate-700">
            <h4 className="font-bold text-slate-400 uppercase tracking-widest text-xs mb-6">YARIŞMA KURALLARI</h4>
            <div className="space-y-4">
               {[
                 { icon: "⚡", title: "Hızlı Ol", desc: "Zaman dolmadan cevapla." },
                 { icon: "⏳", title: "Sabırlı Ol", desc: "Cevap 1 dk sonra açıklanır." },
                 { icon: "🎯", title: "Doğru Odaklan", desc: "Yanlış cevap puan götürebilir." },
                 { icon: "🤝", title: "Takım Çalışması", desc: "Karar vermeden tartışın." }
               ].map((rule, i) => (
                 <div key={i} className="flex gap-4">
                    <div className="w-10 h-10 shrink-0 rounded-xl bg-slate-700 flex items-center justify-center text-xl">{rule.icon}</div>
                    <div>
                      <p className="font-bold text-white text-sm">{rule.title}</p>
                      <p className="text-xs text-slate-400">{rule.desc}</p>
                    </div>
                 </div>
               ))}
            </div>
          </div>
        </div>
      </main>

      {currentRound === RoundType.FINALE && (
        <div className="fixed inset-0 bg-black/95 z-50 flex flex-col items-center justify-center p-6 text-center">
          <div className="mb-12 animate-bounce">
            <div className="inline-block p-8 rounded-[3rem] bg-gradient-to-t from-amber-600 to-amber-300 shadow-[0_0_100px_rgba(245,158,11,0.4)]">
              <svg className="w-32 h-32 text-slate-900" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M5 2a1 1 0 011 1v1h1a1 1 0 010 2H6v1a1 1 0 11-2 0V6H3a1 1 0 010-2h1V3a1 1 0 011-1zm0 10a1 1 0 011 1v1h1a1 1 0 110 2H6v1a1 1 0 11-2 0v-1H3a1 1 0 110-2h1v-1a1 1 0 011-1zM12 2a1 1 0 01.967.744L14.146 7.2 17.5 9.134a1 1 0 010 1.732l-3.354 1.935-1.18 4.455a1 1 0 01-1.933 0L9.854 12.8 6.5 10.866a1 1 0 010-1.732l3.354-1.935 1.18-4.455A1 1 0 0112 2z" clipRule="evenodd"/></svg>
            </div>
          </div>
          <h2 className="text-8xl font-black text-white mb-2 tracking-tighter uppercase italic">Şampiyon</h2>
          
          <div className="mt-8 flex flex-col items-center">
             {[...teams].sort((a,b) => b.totalScore - a.totalScore).slice(0, 1).map(team => (
               <div key={team.id} className="animate-in zoom-in duration-700">
                 <div className="text-9xl mb-6">{team.emoji}</div>
                 <h3 className="text-6xl font-black text-amber-400 mb-4">{team.name}</h3>
                 <div className="px-8 py-3 bg-white/10 rounded-full border border-white/20">
                   <span className="text-3xl text-white font-black">{team.totalScore} TOPLAM PUAN</span>
                 </div>
               </div>
             ))}
          </div>

          <button 
            onClick={() => window.location.reload()}
            className="mt-16 px-16 py-6 bg-amber-500 text-slate-900 rounded-3xl font-black text-2xl hover:bg-amber-400 hover:scale-105 transition-all shadow-2xl"
          >
            YENİ YARIŞMA BAŞLAT
          </button>
        </div>
      )}
    </div>
  );
};

export default App;

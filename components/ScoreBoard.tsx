
import React from 'react';
import { Team, RoundType } from '../types';

interface ScoreBoardProps {
  teams: Team[];
}

const ScoreBoard: React.FC<ScoreBoardProps> = ({ teams }) => {
  const sortedTeams = [...teams].sort((a, b) => b.totalScore - a.totalScore);

  return (
    <div className="bg-slate-800/50 backdrop-blur-md rounded-2xl p-6 border border-slate-700 overflow-hidden">
      <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
        <span className="text-amber-400">🏆</span> CANLI SKORBORD
      </h2>
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-slate-700 text-slate-400 text-sm uppercase">
              <th className="py-3 px-4">Takım</th>
              <th className="py-3 px-4">1. Tur</th>
              <th className="py-3 px-4">2. Tur</th>
              <th className="py-3 px-4">3. Tur</th>
              <th className="py-3 px-4">Final</th>
              <th className="py-3 px-4">Toplam</th>
              <th className="py-3 px-4">Sıra</th>
            </tr>
          </thead>
          <tbody>
            {teams.map((team, index) => (
              <tr key={team.id} className="border-b border-slate-700/50 hover:bg-slate-700/30 transition-colors">
                <td className="py-4 px-4 font-bold flex items-center gap-3">
                  <span className={`w-3 h-3 rounded-full ${team.color}`}></span>
                  {team.name}
                </td>
                <td className="py-4 px-4">{team.scores[RoundType.RAPID_FIRE] || 0}</td>
                <td className="py-4 px-4">{team.scores[RoundType.TEAM_SELECT] || 0}</td>
                <td className="py-4 px-4">{team.scores[RoundType.BUZZER] || 0}</td>
                <td className="py-4 px-4">{team.scores[RoundType.RISK_IT] || 0}</td>
                <td className="py-4 px-4 font-black text-xl text-amber-400">{team.totalScore}</td>
                <td className="py-4 px-4 font-bold">
                   {sortedTeams.findIndex(t => t.id === team.id) + 1}.
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ScoreBoard;


import { RoundType, RoundConfig } from './types';

export const CATEGORIES = [
  "Türk Dili ve Edebiyatı",
  "Matematik",
  "Fizik",
  "Kimya",
  "Biyoloji",
  "Tarih",
  "Coğrafya",
  "Din Kültürü",
  "Felsefe",
  "İngilizce"
];

export const ROUNDS: Record<RoundType, RoundConfig> = {
  [RoundType.INTRO]: {
    type: RoundType.INTRO,
    title: "Hoş Geldiniz!",
    description: "Takımları belirleyelim ve sahneye hazırlanalım.",
    hostScript: "Merhabalar değerli hocalarım ve sevgili arkadaşlar! Bugün 2025-2026 MEB müfredatının en iyilerini sahneye davet ediyoruz. Takımlar hazır mı? Alkışlarınızla başlıyoruz!",
    timePerQuestion: 0,
    pointsPerCorrect: 0,
    penaltyPerWrong: 0
  },
  [RoundType.RAPID_FIRE]: {
    type: RoundType.RAPID_FIRE,
    title: "1. TUR: HIZLI SORU TURU",
    description: "Tüm takımlar aynı anda kağıtlarına yazar veya butonuna basar.",
    hostScript: "Kemerleri bağlayın! Bu turda hız her şeydir. Her soru için sadece 15 saniyeniz var. Bakalım müfredatın temellerine kimler daha hakim? Başlıyoruz!",
    timePerQuestion: 15,
    pointsPerCorrect: 10,
    penaltyPerWrong: 0
  },
  [RoundType.TEAM_SELECT]: {
    type: RoundType.TEAM_SELECT,
    title: "2. TUR: SEÇMELİ TAKIM TURU",
    description: "Kategori seçin, puanları toplayın. Yanlış cevap pas hakkı demektir!",
    hostScript: "Strateji zamanı! Takımlar şimdi kendi uzmanlık alanlarını seçecekler. Unutmayın, doğru cevap +20 puan ama yanlış yaparsanız rakipleriniz ellerini ovuşturmaya başlar!",
    timePerQuestion: 30,
    pointsPerCorrect: 20,
    penaltyPerWrong: 0
  },
  [RoundType.BUZZER]: {
    type: RoundType.BUZZER,
    title: "3. TUR: PASLI SAHNE TURU",
    description: "İlk basan kazanır! Hızlı düşün, doğru karar ver.",
    hostScript: "Dikkatler sahnede! Eliniz butonda, gözünüz ekranda olsun. +30 puan kazandırabilir ama dikkatli olun; yanlış cevap -10 puan götürür. Seyirciler, sessizlik lütfen!",
    timePerQuestion: 20,
    pointsPerCorrect: 30,
    penaltyPerWrong: 10
  },
  [RoundType.RISK_IT]: {
    type: RoundType.RISK_IT,
    title: "FİNAL: RİSK AL",
    description: "Tüm dengeleri değiştirecek son soru!",
    hostScript: "🔥 HER ŞEY DEĞİŞEBİLİR! İşte o an geldi. Şimdiye kadar kazandığınız puanları riske atma vakti. Ne kadar güveniyorsunuz kendinize? Zirve ya da hüsran... Karar sizin!",
    timePerQuestion: 60,
    pointsPerCorrect: 0, // Dynamic
    penaltyPerWrong: 0 // Dynamic
  },
  [RoundType.FINALE]: {
    type: RoundType.FINALE,
    title: "ŞAMPİYON",
    description: "Sonuçlar ve ödül töreni.",
    hostScript: "İnanılmaz bir rekabetti! İşte günün birincisi, alkışlarınızla şampiyon takımımızı ilan ediyoruz!",
    timePerQuestion: 0,
    pointsPerCorrect: 0,
    penaltyPerWrong: 0
  }
};

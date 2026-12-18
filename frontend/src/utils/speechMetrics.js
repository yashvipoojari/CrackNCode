const FILLER_WORDS = ["um", "uh", "like", "actually", "basically", "you know", "i mean", "so"];

export const analyzeSpeech = (transcript, durationInSeconds) => {
  if (!transcript || transcript.trim().length === 0) {
    return { wpm: 0, fillerCount: 0, fillerBreakdown: {}, score: 100 };
  }

  const words = transcript.toLowerCase().match(/\b\w+\b/g) || [];
  const totalWords = words.length;
  const durationInMinutes = durationInSeconds > 0 ? durationInSeconds / 60 : 0.5;

  const wpm = Math.round(totalWords / durationInMinutes);

  const fillerBreakdown = {};
  let totalFillers = 0;

  FILLER_WORDS.forEach((filler) => {
    const regex = new RegExp(`\\b${filler}\\b`, "gi");
    const matches = transcript.match(regex);
    if (matches) {
      fillerBreakdown[filler] = matches.length;
      totalFillers += matches.length;
    }
  });

  let score = 100 - totalFillers * 3;
  if (wpm < 90 || wpm > 170) score -= 15;
  score = Math.max(40, Math.min(100, score));

  return {
    wpm,
    fillerCount: totalFillers,
    fillerBreakdown,
    score
  };
};
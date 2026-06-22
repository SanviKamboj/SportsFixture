/**
 * Generates fair random pairings between ladder teams.
 * - Shuffles teams (Fisher–Yates)
 * - Pairs them sequentially, skipping anyone already paired
 * - Skips a pairing if it duplicates an already-active (scheduled/ongoing) fixture
 * - If odd number of teams, last team is left unpaired (bye)
 *
 * @param {Array} teams - array of { _id, rank, ... } ladder team docs
 * @param {Array} activeFixtures - array of existing fixtures with status scheduled/ongoing
 * @returns {Array} pairs - array of { team1, team2 }
 */
function generateRandomPairings(teams, activeFixtures = []) {
  const shuffled = [...teams];
  // Fisher-Yates shuffle
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  const activeSet = new Set(
    activeFixtures.map(f => {
      const ids = [f.team1.toString(), f.team2.toString()].sort();
      return ids.join('-');
    })
  );

  const used = new Set();
  const pairs = [];

  for (let i = 0; i < shuffled.length; i++) {
    const teamA = shuffled[i];
    if (used.has(teamA._id.toString())) continue;

    for (let j = i + 1; j < shuffled.length; j++) {
      const teamB = shuffled[j];
      if (used.has(teamB._id.toString())) continue;

      const key = [teamA._id.toString(), teamB._id.toString()].sort().join('-');
      if (activeSet.has(key)) continue; // duplicate active match, skip this pairing

      pairs.push({ team1: teamA.team || teamA._id, team2: teamB.team || teamB._id });
      used.add(teamA._id.toString());
      used.add(teamB._id.toString());
      break;
    }
  }

  return pairs;
}

module.exports = { generateRandomPairings };

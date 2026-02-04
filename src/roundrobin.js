const teams = [
  "Mango",
  "Team Splinter",
  "Chopped Chin",
  "Low Taper Fades",
  "The Chill Guys",
];

function generateMatches(teams) {
  const matches = [];
  const seen = new Set();

  // Generate all unique team pairings
  for (let i = 0; i < teams.length; i++) {
    for (let j = i + 1; j < teams.length; j++) {
      const homeTeam = teams[i];
      const awayTeam = teams[j];
      const matchKey = `${homeTeam}-${awayTeam}`;

      if (!seen.has(matchKey)) {
        matches.push([homeTeam, awayTeam]);
        seen.add(matchKey);
      }
    }
  }

  return matches;
}

// Generate and display matches
const matches = generateMatches(teams);
console.log("\nTeam Matchups:");
matches.forEach((match, index) => {
  console.log(`Match ${index + 1}: ${match[0]} vs ${match[1]}`);
});

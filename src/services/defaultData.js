// High-quality, premium pre-populated cricket records, match stats, and official assets.
export const defaultData = {
  settings: {
    title: "CRICINFO PREMIUM",
    subtitle: "The Ultimate Cricket Telemetry & Statistics Center",
    logoText: "CRICINFO",
    logoIcon: "🏏",
    logoUrl: "", // Optional image logo URL. If blank, falls back to text/icon
    heroCtaText: "Check ICC Standings",
    heroCtaUrl: "" // Empty by default -> CTA button hidden
  },
  liveMatch: {
    team1: "India",
    team1Short: "IND",
    team1Color: "#FF9933",
    team1Score: "348/6 (88.4 Overs)",
    team2: "Australia",
    team2Short: "AUS",
    team2Color: "#FFCD00",
    team2Score: "Yet to Bat",
    status: "LIVE - DAY 1, STUMPS",
    venue: "Melbourne Cricket Ground (MCG)",
    description: "Border-Gavaskar Trophy • 3rd Test. India won the toss and elected to bat. Virat Kohli anchors the innings with an elegant 112* alongside KL Rahul who scored a patient 68. Pat Cummins leads the Aussie attack with 3 wickets.",
    ctaText: "Watch Live Footage",
    ctaUrl: "" // Empty by default -> CTA button hidden
  },
  news: [
    {
      id: "news-1",
      slug: "kohlis-century-puts-india-in-command-at-mcg",
      title: "Kohli's Century Puts India in Command at MCG",
      description: "A masterful, gritty century from Virat Kohli anchors India's innings on Day 1 of the third Test against a relentless Australian bowling attack. The veteran batsman displayed extraordinary patience and shot selection, playing out 247 deliveries for his 112 not out as India closed the day on 348/6. His partnership with KL Rahul, who scored a patient 68, was the cornerstone of India's first innings dominance. Pat Cummins led the Australian attack with 3 wickets, while Mitchell Starc bowled with genuine pace throughout the day. The Melbourne pitch offered assistance for seamers early on, but Kohli's technique proved immaculate as he left confidently outside off stump and dispatched anything short with authority. This century extends his remarkable record at the MCG, where he now averages over 70 in Test cricket.",
      category: "Test Series",
      date: "May 28, 2026",
      imageUrl: "https://images.unsplash.com/photo-1531415080290-bc98545bab3f?auto=format&fit=crop&w=800&q=80",
      redirectUrl: "" // Empty by default -> No redirect/link (renders statically)
    },
    {
      id: "news-2",
      slug: "ipl-mega-auction-2027-top-players-to-watch",
      title: "IPL Mega Auction 2027: Top Players to Watch",
      description: "With franchise retentions finalized, we analyze the top international stars and emerging domestic talents expected to trigger intense bidding wars at the upcoming IPL Mega Auction. Key names include England's Harry Brook, who has been in sensational form across formats, and Australia's Cameron Green, whose all-round abilities make him a prized asset. Among domestic talents, several uncapped players from the Ranji Trophy circuit have caught scouts' eyes with exceptional performances. The auction dynamics are expected to shift significantly with the increased purse of ₹120 crore per franchise, allowing teams to build more balanced squads. Strategic retention choices by franchises have left several marquee players in the auction pool, setting up what promises to be the most competitive bidding event in IPL history.",
      category: "IPL 2027",
      date: "May 26, 2026",
      imageUrl: "https://images.unsplash.com/photo-1540747737956-37872404a82f?auto=format&fit=crop&w=800&q=80",
      redirectUrl: "" // Empty by default
    },
    {
      id: "news-3",
      slug: "fast-bowlers-dominate-t20-world-cup-strategy-shift",
      title: "Fast Bowlers Dominate: T20 World Cup Strategy Shift",
      description: "Tactical masterclass on how pitch conditions and sophisticated ball tracking are prompting teams to stock up on express-pace spearheads for the upcoming T20 World Cup. The traditional reliance on spin in the middle overs is being challenged by data-driven insights showing that pace bowlers with speeds above 145 km/h are significantly more effective at taking wickets in the powerplay and death overs. Teams like Australia and England have already adjusted their squads, prioritizing raw pace alongside variations. The shift is also driven by modern batting approaches — aggressive batsmen who used to dominate spinners are finding it harder to maneuver against well-executed short-pitched bowling and precision yorkers. Analysts predict this trend will reshape T20 team compositions for the next decade.",
      category: "Analysis",
      date: "May 24, 2026",
      imageUrl: "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=800&q=80",
      redirectUrl: "" // Empty by default
    }
  ],
  footage: [
    {
      id: "foot-1",
      title: "Jasprit Bumrah's Masterclass: All 5 Wickets in London",
      description: "Relive the lethal spell of swing and pin-point yorkers that dismantled the opposition's top order under overcast English skies.",
      duration: "08:45",
      category: "Highlights",
      imageUrl: "https://images.unsplash.com/photo-1624526261182-ab3dfc649c72?auto=format&fit=crop&w=800&q=80",
      redirectUrl: "" // Empty by default -> Renders static without redirect cursor/link
    },
    {
      id: "foot-2",
      title: "Classic Innings: Sachin Tendulkar's 'Desert Storm' 143",
      description: "Take a trip down memory lane to Sharjah 1998, when a legendary sandstorm was matched only by the brilliance of the Master Blaster's willow.",
      duration: "15:20",
      category: "Archives",
      imageUrl: "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?auto=format&fit=crop&w=800&q=80",
      redirectUrl: "" // Empty by default
    },
    {
      id: "foot-3",
      title: "Super Over Thriller: NZ vs ENG T20 Finals",
      description: "Experience the heart-stopping final over and subsequent tie-breaker that decided the most dramatic short-format international final of the decade.",
      duration: "06:12",
      category: "T20 Matches",
      imageUrl: "https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=800&q=80",
      redirectUrl: "" // Empty by default
    }
  ],
  players: [
    {
      id: "play-1",
      name: "Virat Kohli",
      role: "Top-Order Batsman",
      team: "India",
      imageUrl: "https://images.unsplash.com/photo-1568602471122-7832951cc4c5?auto=format&fit=crop&w=800&q=80",
      bio: "Widely regarded as one of the greatest batsmen in modern cricket history, holding countless records in chase mastery, runs, and international centuries.",
      stats: {
        matches: "113 Tests / 295 ODIs",
        runs: "26,942 Int'l Runs",
        average: "49.1 Test / 58.7 ODI",
        centuries: "80"
      },
      redirectUrl: "" // Empty by default
    },
    {
      id: "play-2",
      name: "Pat Cummins",
      role: "Right-Arm Fast / Captain",
      team: "Australia",
      imageUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=80",
      bio: "A phenomenal pace bowler and inspiring captain who led Australia to World Test Championship and ODI World Cup triumphs through exemplary tactical vision.",
      stats: {
        matches: "62 Tests / 88 ODIs",
        wickets: "269 Test / 141 ODI",
        economy: "3.12 Test / 5.23 ODI",
        fiveWickets: "12"
      },
      redirectUrl: "" // Empty by default
    },
    {
      id: "play-3",
      name: "Rashid Khan",
      role: "Leg-Break Bowler",
      team: "Afghanistan",
      imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80",
      bio: "A global T20 icon who revolutionized leg-spin bowling with his lightning-fast arm action, devious googlies, and high-energy lower-order batting.",
      stats: {
        matches: "104 T20Is / 101 ODIs",
        wickets: "152 T20I / 185 ODI",
        economy: "6.08 T20I / 4.89 ODI",
        bestBowling: "7/18"
      },
      redirectUrl: "" // Empty by default
    }
  ]
};

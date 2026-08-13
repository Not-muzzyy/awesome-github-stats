/**
 * Steam API Integration
 *
 * Fetches gaming data from Steam's public Web API.
 * Free API key: https://steamcommunity.com/dev/apikey
 *
 * Used when a card has steamId set — auto-populates
 * gaming hours and top games from the player's profile.
 */

interface SteamGame {
  appid: number;
  name: string;
  playtime_forever: number; // minutes
  playtime_2weeks?: number; // minutes
  img_icon_url?: string;
}

interface SteamOwnedGamesResponse {
  response: {
    game_count: number;
    games: SteamGame[];
  };
}

interface SteamPlayerSummary {
  steamid: string;
  personaname: string;
  profileurl: string;
  avatar: string;
  personastate: number;
  gameextrainfo?: string; // currently playing game name
  gameid?: string;
}

interface SteamPlayerSummaryResponse {
  response: {
    players: SteamPlayerSummary[];
  };
}

export interface SteamGamingData {
  totalHours: number;
  currentGame: string | null;
  topGames: { name: string; hours: number }[];
  playerName: string;
  recentHours: number;
}

const STEAM_API_BASE = 'https://api.steampowered.com';

/**
 * Fetch a player's owned games and compute gaming stats.
 * Requires STEAM_API_KEY environment variable.
 */
export async function fetchSteamData(steamId: string): Promise<SteamGamingData | null> {
  const apiKey = process.env.STEAM_API_KEY;
  if (!apiKey) {
    console.warn('STEAM_API_KEY not set — skipping Steam integration');
    return null;
  }

  try {
    // Fetch owned games and player summary in parallel
    const [gamesRes, playerRes] = await Promise.all([
      fetch(
        `${STEAM_API_BASE}/IPlayerService/GetOwnedGames/v1/?key=${apiKey}&steamid=${steamId}&include_appinfo=true&include_played_free_games=true&format=json`,
        { next: { revalidate: 3600 } } // Cache for 1 hour
      ),
      fetch(
        `${STEAM_API_BASE}/ISteamUser/GetPlayerSummaries/v2/?key=${apiKey}&steamids=${steamId}&format=json`,
        { next: { revalidate: 300 } } // Cache for 5 min (for current game)
      ),
    ]);

    if (!gamesRes.ok || !playerRes.ok) {
      console.error('Steam API error:', gamesRes.status, playerRes.status);
      return null;
    }

    const gamesData: SteamOwnedGamesResponse = await gamesRes.json();
    const playerData: SteamPlayerSummaryResponse = await playerRes.json();

    const player = playerData.response.players[0];
    const games = gamesData.response.games || [];

    // Sort by playtime descending
    const sortedGames = [...games].sort((a, b) => b.playtime_forever - a.playtime_forever);

    // Total hours across all games
    const totalMinutes = games.reduce((sum, g) => sum + g.playtime_forever, 0);

    // Recent 2-week hours
    const recentMinutes = games.reduce((sum, g) => sum + (g.playtime_2weeks || 0), 0);

    // Top 5 games
    const topGames = sortedGames.slice(0, 5).map((g) => ({
      name: g.name,
      hours: Math.round(g.playtime_forever / 60),
    }));

    return {
      totalHours: Math.round(totalMinutes / 60),
      currentGame: player?.gameextrainfo || null,
      topGames,
      playerName: player?.personaname || 'Unknown',
      recentHours: Math.round(recentMinutes / 60),
    };
  } catch (error) {
    console.error('Steam API fetch failed:', error);
    return null;
  }
}

/**
 * Resolve a Steam vanity URL to a 64-bit Steam ID.
 * Accepts either a 64-bit ID directly or a vanity name.
 */
export async function resolveSteamId(input: string): Promise<string | null> {
  // If it looks like a 64-bit Steam ID already (17 digits), return as-is
  if (/^\d{17}$/.test(input)) {
    return input;
  }

  const apiKey = process.env.STEAM_API_KEY;
  if (!apiKey) return null;

  try {
    const res = await fetch(
      `${STEAM_API_BASE}/ISteamUser/ResolveVanityURL/v1/?key=${apiKey}&vanityurl=${input}&format=json`
    );

    if (!res.ok) return null;

    const data = await res.json();
    if (data.response.success === 1) {
      return data.response.steamid;
    }
    return null;
  } catch {
    return null;
  }
}

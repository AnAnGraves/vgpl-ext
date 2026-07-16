import * as Vgpl from "@/common";
import * as IgdbAccess from "@/IgdbInterface";

export interface RecentGameCard extends IgdbAccess.GameCard {
  appid: number; //this is the STEAM app id, not to be confused with the IGDB id
  playtime_2weeks: number;
  playtime_forever: number;
}

export const RecentLoadingCard: RecentGameCard = {
  ...IgdbAccess.LoadingCard,
  appid: 0,
  playtime_2weeks: 0,
  playtime_forever: 0,
};

export const RecentErrorCard: RecentGameCard = {
  ...IgdbAccess.ErrorCard,
  appid: 0,
  playtime_2weeks: 0,
  playtime_forever: 0,
};

export interface RecentGameEntry {
  id: number;
  card: RecentGameCard;
}

export type RecentGameCards = RecentGameCard[];

export async function GetRecentGamesForUser(
  steamid: string,
  count: number = 5,
): Promise<RecentGameCards> {
  try {
    const gameResponse = await fetch(
      Vgpl.VgplServerURL() + "/steam/recentgames/",
      {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          steamid: steamid,
          count: count,
        }),
      },
    );

    if (!gameResponse.ok) {
      throw new Error(
        "HTTP error code when attempting to contact server: " +
          gameResponse.status +
          " - " +
          gameResponse.statusText,
      );
    }

    const recentGamesArray =
      ((await gameResponse.json()) as RecentGameEntry[]) || null;
    if (!recentGamesArray) {
      throw new Error("Received bad or no json in server response!");
    }

    return recentGamesArray.map((entry) => {
      return entry.card;
    });
  } catch (err) {
    console.error("GetRecentGamesForSteamUser: " + err);
    return Promise.reject();
  }
}

export function GetPlaytimeString(minutes: number) {
  let hours = minutes / 60;
  hours *= 10;
  hours = Math.ceil(hours);
  hours /= 10;
  return hours + " hours";
}

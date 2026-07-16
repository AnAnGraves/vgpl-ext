import * as Vgpl from "@/common";

export interface GameCard {
  title: string;
  publishers: string[];
  developers: string[];
  genres: string[];
  release_date: string;
  cover: string;
  desc: string;
  url: string;
  id: string;
  idx?: number; //needed for v-for to work right when there's error cards
}

export const LoadingCard: GameCard = {
  title: "Loading...",
  publishers: ["Loading..."],
  developers: ["Loading..."],
  genres: ["Loading..."],
  release_date: "Loading...",
  cover: "/loading.png",
  desc: "Loading...",
  url: "https://igdb.com",
  id: "0",
};

export const ErrorCard: GameCard = {
  title: "[GAME NOT FOUND]",
  publishers: ["-"],
  developers: ["-"],
  genres: ["-"],
  release_date: "-",
  cover: "/error.png",
  desc: "-",
  url: "",
  id: "0",
};

export type GameCards = GameCard[];

export async function GetCardDataForIds(
  Ids: { id: number }[],
): Promise<GameCards> {
  let OutCards: Array<GameCard> = new Array<GameCard>(Ids.length);

  try {
    const gameResponse = await fetch(Vgpl.VgplServerURL() + "/vgpl/bulkdata/", {
      method: "POST",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        idList: Ids.map((value: { id: number }) => {
          return value.id;
        }),
      }),
    });

    if (gameResponse.ok) {
      const cardJson = (await gameResponse.json()) as Array<
        { id: number; card: GameCard } | undefined
      >;
      const cardMap = new Array<{ id: number; card: GameCard }>();

      for (const item of cardJson) {
        if (item) {
          //console.log("pushing game: " + JSON.stringify(item));
          cardMap.push(item);
        } else {
          //console.log("Disacarding bad game!");
        }
      }

      //console.log(JSON.stringify(cardMap));
      for (let j = 0; j < Ids.length; j++) {
        if (Ids.at(j)?.id) {
          let found = false;
          for (let k = 0; k < cardMap.length; k++) {
            if (Ids.at(j)?.id === cardMap.at(k)?.id) {
              found = true;
              OutCards = OutCards.with(j, cardMap.at(k)?.card || ErrorCard);
              break;
            }
          }

          if (!found) {
            console.log("NO RESPONSE FOR ID " + Ids.at(j)?.id);

            //make a copy, otherwise this will modify the original and keep appending more ids every time it happens
            const tmpCard: GameCard = structuredClone(ErrorCard);
            tmpCard.title = tmpCard.title.replace(
              "]",
              " - " + Ids.at(j)?.id + " ]",
            );
            OutCards[j] = tmpCard;
          }
        }
      }
    } else {
      console.error(
        "!!!Server Returned Error: " +
          gameResponse.status +
          " - " +
          gameResponse.statusText,
      );
      return Promise.reject(
        new Error(
          "!!!Server Returned Error: " +
            gameResponse.status +
            " - " +
            gameResponse.statusText,
        ),
      );
    }
  } catch (err) {
    console.error("GetCardDataForIds CAUGHT ERROR - " + err);
    return Promise.reject(err);
  }

  //no errors!
  return OutCards;
}

export function GetPublisherString(game: GameCard) {
  return game?.publishers?.length
    ? game.publishers[0] +
        (game.publishers.length > 1
          ? "\r\n + " +
            (game.publishers.length - 1) +
            (game.publishers.length > 2 ? " others." : "other.")
          : "")
    : "[No Record]";
}

export function GetDeveloperString(game: GameCard) {
  return game?.developers?.length
    ? (game.developers.length > 1 ? "• " : "") + game.developers.join("\r\n• ")
    : "[No Record]";
}

export function GetGenreString(game: GameCard) {
  return game?.genres?.length
    ? (game.genres.length > 1 ? "• " : "") + game.genres.join("\r\n• ")
    : "[No Record]";
}

export function FormatSummaryString(input: string): string {
  return JSON.parse(input);
}

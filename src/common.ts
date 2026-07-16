//app-wide utility functions and definitions

export interface UserRecord {
  id: number;
  username: string;
  email: string;
  steamlinked: boolean;
  steamid: string | null;
}

export interface AuthReturn {
  auth: boolean;
  user?: UserRecord;
  msg?: string;
}

export interface OtherUser {
  user?: UserRecord;
  msg?: string;
}

export function VgplServerURL() {
  return "https://angremlin.com";
}

export function getCookieValue(name: string): string {
  return (
    document.cookie.match("(^|;)\\s*" + name + "\\s*=\\s*([^;]+)")?.pop() || ""
  );
}

export function connectToSteam() {
  window.location.assign(VgplServerURL() + "/steam/connect");
}

export async function DisconnectSteam() {
  window.location.assign(VgplServerURL() + "/steam/disconnect");
}

export function GetQueryArguments(): URLSearchParams {
  return new URLSearchParams(window.location.search);
}

export function getLoginInfo(): { loggedin: boolean; user: UserRecord | null } {
  if (getCookieValue("loggedin") !== "true") {
    return { loggedin: false, user: null };
  }

  return {
    loggedin: true,
    user: {
      id: Number(getCookieValue("id")),
      username: getCookieValue("username"),
      email: getCookieValue("email"),
      steamlinked: getCookieValue("steamlinked") === "true",
      steamid: getCookieValue("steamid"),
    },
  };
}

// sets loggedin = true and inserts the user data in the cookie store
export function setLoggedInUser(
  user: UserRecord,
  persistentConsent: boolean = false,
) {
  let timeString = "";
  if (persistentConsent) {
    const now = new Date();
    const time = now.getTime();
    const expireTime = time + 1000 * 60 * 60 * 24 * 7; //one week
    now.setTime(expireTime);
    timeString = "expires=" + now.toUTCString() + ";";
  }
  document.cookie = "loggedin = true;" + timeString;
  document.cookie = "id = " + String(user.id) + ";" + timeString;
  document.cookie = "username = " + String(user.username) + "; " + timeString;
  document.cookie = "email = " + user.email + "; " + timeString;
  document.cookie =
    "steamlinked = " +
    (user.steamlinked ? "true" : "false") +
    "; " +
    timeString;
  document.cookie = "steamid = " + user.steamid + ";" + timeString;
}

//clears login data from the cookie store
export async function doLogOut() {
  const logoutPromises: Promise<void>[] = [];

  const authPromise = fetch(VgplServerURL() + "/auth/logout/", {
    method: "POST",
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
    },
  });

  logoutPromises.push(window.cookieStore.delete("loggedin"));
  logoutPromises.push(window.cookieStore.delete("id"));
  logoutPromises.push(window.cookieStore.delete("username"));
  logoutPromises.push(window.cookieStore.delete("email"));
  logoutPromises.push(window.cookieStore.delete("steamlinked"));
  logoutPromises.push(window.cookieStore.delete("steamid"));
  return Promise.all([Promise.all(logoutPromises), authPromise]);
}

//utility function because vue statements can't access window
export function Reload() {
  window.location.reload();
}

export function goToLogIn() {
  const encodedPath = encodeURIComponent(window.location.pathname);
  const loginPath = window.origin + "/login";
  window.location.assign(loginPath + "?from=" + encodedPath);
}

export function goToRegister() {
  const encodedPath = encodeURIComponent(window.location.pathname);
  const loginPath = window.origin + "/register";
  window.location.assign(loginPath + "?from=" + encodedPath);
}

export async function GetUserInfo(username: string): Promise<OtherUser> {
  let userResponse: Response | null = null;

  try {
    userResponse = await fetch(
      VgplServerURL() + "/auth/otheruser/" + username,
      {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        //signal: AbortSignal.timeout(5000),
      },
    );
  } catch (err) {
    return { msg: "USER INFO REQUEST ERROR - " + err };
  }

  if (!userResponse) {
    return { msg: "No response received from server!" };
  } else if (userResponse.ok) {
    const userJson = (await userResponse.json()) as AuthReturn;
    if (userJson.auth) {
      return { user: userJson.user };
    } else {
      return { msg: "Error Retrieving User Activity: " + userJson.msg };
    }
  } else {
    return {
      msg: "Error Retrieving User Activity: " + userResponse.statusText,
    };
  }

  return { msg: "SOMETHING DIFFERENT HAPPENED?" };
}

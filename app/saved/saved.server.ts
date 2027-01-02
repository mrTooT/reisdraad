import { createCookie } from "react-router";
import { destinations } from "~/destinations/index.server";
import { knownPlaces } from "./list";

/** Een cookie in plaats van localStorage: dan klopt de pagina meteen en werkt bewaren zonder JavaScript. */
const cookie = createCookie("saved", {
  path: "/",
  sameSite: "lax",
  httpOnly: true,
  secure: import.meta.env.PROD,
  maxAge: 60 * 60 * 24 * 365,
});

export async function readSaved(request: Request): Promise<string[]> {
  return knownPlaces(await cookie.parse(request.headers.get("Cookie")), destinations);
}

export async function savedHeaders(saved: string[]): Promise<HeadersInit> {
  return { "Set-Cookie": await cookie.serialize(saved) };
}

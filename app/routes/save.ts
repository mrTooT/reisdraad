import { data, redirect } from "react-router";
import { destinations } from "~/destinations/index.server";
import { defaultLocale, isLocale } from "~/i18n/config";
import { knownPlaces, safeReturn, setSaved } from "~/saved/list";
import { savedPath } from "~/saved/paths";
import { readSaved, savedHeaders } from "~/saved/saved.server";
import type { Route } from "./+types/save";

export async function action({ params, request }: Route.ActionArgs) {
  const locale = isLocale(params.locale) ? params.locale : defaultLocale;
  const form = await request.formData();
  const [key] = knownPlaces([form.get("place")], destinations);
  if (!key) throw data(null, { status: 400 });

  const saved = setSaved(await readSaved(request), key, form.get("save") === "yes");
  const headers = await savedHeaders(saved);
  // Zonder JavaScript stuurt het formulier mee waar je was. Met JavaScript blijf je gewoon op de pagina.
  const returnTo = form.get("returnTo");
  return returnTo === null
    ? data({ saved }, { headers })
    : redirect(safeReturn(returnTo, savedPath(locale)), { headers });
}

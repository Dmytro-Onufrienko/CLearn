// Every test starts signed in: a storage state with the access cookie for the test password (playwright.config.ts).
import { writeFileSync } from "node:fs";
import { accessToken } from "../src/access.ts";
import { E2E_PASSWORD } from "./password.ts";

export default async function globalSetup() {
  const cookie = { name: "clearn_access", value: await accessToken(E2E_PASSWORD), domain: "localhost", path: "/", expires: -1, httpOnly: true, secure: false, sameSite: "Lax" as const };
  writeFileSync("e2e/.auth.json", JSON.stringify({ cookies: [cookie], origins: [] }));
}

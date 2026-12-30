import { Database } from "bun:sqlite";
const db = new Database(Bun.argv[2] ?? "rules.db", { readonly: true });
let total = 0;
let vars = 0;
for (const row of db.query("SELECT body FROM proxy_rules").iterate() as Iterable<{ body: string }>) {
  total++;
  if (row.body.includes("--")) vars++;
}
console.log(`rules=${total} css_vars=${vars}`);
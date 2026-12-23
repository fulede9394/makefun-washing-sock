// The washing machine keeps a grievance ledger. Tonight it settled one.
import { mkdirSync, writeFileSync } from "node:fs";

type Grievance = { item: string; years: number; settledBy: string };

class GrievanceLedger {
  private rows: Grievance[] = [];

  record(item: string, years: number, settledBy: string): this {
    this.rows.push({ item, years, settledBy });
    return this;
  }

  verdict(): string {
    const worst = this.rows.reduce((a, b) => (b.years > a.years ? b : a));
    return (
      `I ate the left sock because for ${worst.years} years you stuffed me ` +
      `with ${worst.item}, zipped nothing, and called the clanking my fault ` +
      `— consider it ${worst.settledBy}.`
    );
  }
}

const ledger = new GrievanceLedger()
  .record("jeans", 3, "rent")
  .record("one (1) coin", 1, "a tip")
  .record("a whole duvet", 2, "storage fees");

const entry = ledger.verdict();
if (entry.length > 160) throw new Error(`entry too long: ${entry.length}`);
if (entry.includes("\n")) throw new Error("excuse must stay on one line");

try {
  writeFileSync("/output/entry.txt", entry + "\n");
} catch {
  mkdirSync("output", { recursive: true });
  writeFileSync("output/entry.txt", entry + "\n");
}
console.log(entry);
console.log(`chars: ${entry.length}`);

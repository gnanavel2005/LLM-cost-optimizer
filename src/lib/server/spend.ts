// Daily LLM spend guard. Reserves a worst-case cost BEFORE each call and refunds the difference after.
// Per-instance memory: also set a hard monthly limit on the Anthropic workspace itself (see README).
const DAILY_CAP_USD = Number(process.env.LLM_DAILY_CAP_USD ?? "2");
let day = "";
let spent = 0;

function roll() {
  const today = new Date().toISOString().slice(0, 10);
  if (today !== day) { day = today; spent = 0; }
}

export function reserve(usd: number): boolean {
  roll();
  if (spent + usd > DAILY_CAP_USD) return false;
  spent += usd;
  return true;
}

export function settle(reserved: number, actual: number) {
  roll();
  spent = Math.max(0, spent - reserved + actual);
}

export const spendToday = () => { roll(); return spent; };
export const dailyCap = () => DAILY_CAP_USD;

import { CommonFunctions } from "../common/CommonFunctions";
import { HashiBaseConstants as hbc } from "../solver/HashiBaseConstants";
import { ratingSummary } from "../solver/RatingSummary";

function check(ok: boolean, message: string) {
  if (!ok) throw new Error(message);
}

function throwsRangeError(url: string): boolean {
  try {
    CommonFunctions.decodeBoard(url, hbc.emptyCell);
  } catch (e) {
    return e instanceof RangeError;
  }
  return false;
}

// 自作の盤面。URLの書き方が違っても同じ盤面として読む。
const body = "hashi/5/5/3h42q12h2g22g";
const expected = JSON.stringify(CommonFunctions.decodeBoard(body, hbc.emptyCell));
for (const url of [
  "https://puzz.link/p?" + body,
  "https://puzz.link/p?" + body + "/",
  "  https://puzz.link/p?" + body + "\n",
  "https://puzz.link/p?" + body + "#memo",
  "https://puzz.link/p?" + body + "&foo=1",
  "https://puzz.link/p?hashikake/5/5/3h42q12h2g22g",
]) {
  check(JSON.stringify(CommonFunctions.decodeBoard(url, hbc.emptyCell)) === expected, "同じ盤面として読む " + JSON.stringify(url));
}

// 末尾の / で別の盤面になると、手順のない結果が返っていた。
const plain = ratingSummary(body);
const slash = ratingSummary(body + "/");
check(plain.history.length > 0 && slash.history.length === plain.history.length && slash.title === plain.title, "末尾の / を付けた判定");

for (const url of ["hashi/5/x/3h42q12h2g22g", "hashi/0/5/3h42q12h2g22g", "hashi/5/5/3h42q12h2g22g1"]) {
  check(throwsRangeError(url), "読み込めないURL " + url);
}
console.log("decode board checks passed");

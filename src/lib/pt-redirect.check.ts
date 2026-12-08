import { wantsPortuguese } from "./pt-redirect";

const assert = (condition: boolean, message: string) => {
  if (!condition) throw new Error(message);
};

assert(wantsPortuguese(undefined, null) === false, "no language");
assert(wantsPortuguese(undefined, "pt-BR,pt;q=0.9") === true, "pt-BR");
assert(
  wantsPortuguese(undefined, "en-US,en;q=0.9,pt;q=0.8") === false,
  "english listed first",
);
assert(
  wantsPortuguese(undefined, "pt-BR;q=0.4,en;q=0.9") === false,
  "english weighs more",
);
assert(wantsPortuguese(undefined, "fr,pt;q=0.8") === true, "pt after unknown");
assert(wantsPortuguese("en", "pt-BR,pt;q=0.9") === false, "english cookie");
assert(wantsPortuguese("pt", "en-US,en;q=0.9") === true, "portuguese cookie");

console.log("ok");

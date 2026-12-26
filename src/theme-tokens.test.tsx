import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { Badge } from "@particle-academy/react-fancy";
import { FunLabLevelUp, FunLabXpFeed } from "./index";

/**
 * Classes are resolved the way Tailwind and the browser do: `/NN` is the alpha, and
 * `var(--token, fallback)` is the token when a host sets it, else the fallback.
 */
type Tokens = Record<string, string>;

function resolveVar(value: string, tokens: Tokens): string {
  const match = /^var\((--fancy-[a-z0-9-]+),(.*)\)$/.exec(value);
  if (!match) return value;
  return tokens[match[1] as string] ?? resolveVar(match[2] as string, tokens);
}

/** `dark:bg-[color:var(--fancy-p-x-500,var(--color-rose-500))]/10` to `dark:bg-rose-500/10`. */
function paint(cls: string, tokens: Tokens = {}): string {
  const match = /^(.*)-\[color:(.*)\](\/\d+)?$/.exec(cls);
  if (!match) return cls;
  const colour = resolveVar(match[2] as string, tokens).replace(/^var\(--color-([a-z]+-\d+)\)$/, "$1");
  return `${match[1]}-${colour}${match[3] ?? ""}`;
}

/** Every class in `cls`, painted and sorted, so two badges can be compared whole. */
const classes = (cls: string, tokens?: Tokens) => cls.split(" ").map((c) => paint(c, tokens)).sort();
/** The classes that still name a fixed palette colour once every token is set. */
const FIXED = /-(?:zinc|green|violet|indigo|blue)-\d+/;
/** Every token `cls` reads, each set to a colour of its own. */
const allTokens = (cls: string): Tokens =>
  Object.fromEntries([...cls.matchAll(/--fancy-[a-z0-9-]+/g)].map(([t], i) => [t, `#0000${String(i).padStart(2, "0")}`]));

/** The class attribute of the badge that says `text`. */
function badge(el: React.ReactElement, text: string): string {
  const tags = renderToStaticMarkup(el).match(/<span[^>]*data-react-fancy-badge[^>]*>[^<]*/g) ?? [];
  const tag = tags.find((t) => t.endsWith(`>${text}`));
  if (!tag) throw new Error(`no badge says ${text}`);
  return /class="([^"]*)"/.exec(tag)![1]!;
}

const event = {
  profile_id: 7, gamed_metric_id: 3, gamed_metric_slug: "combat", gamed_metric_name: "Combat", level: 3, level_name: "Adept",
  xp_threshold: 200, total_xp: 250, achievements: [{ id: 2, slug: "adept", name: "Adept badge" }], occurred_at: "2026-11-05T12:00:00Z",
};
const unlocked = badge(<FunLabLevelUp event={event} announce={false} />, "Adept badge");
const level = badge(<FunLabXpFeed items={[{ ...event, id: "1", type: "metric.level-reached" } as never]} announce={false} />, "Level up");

describe("badges follow the kit's tokens", () => {
  it("with no token set, each is exactly the badge react-fancy paints in the old hue", () => {
    expect(classes(unlocked)).toEqual(classes(badge(<Badge variant="soft" color="green">x</Badge>, "x")));
    expect(classes(level)).toEqual(classes(badge(<Badge variant="soft" color="violet" size="sm">x</Badge>, "x")));
  });

  it("setting the scale repaints every colour, in light and dark", () => {
    for (const [cls, role] of [[unlocked, "success"], [level, "accent"]] as const) {
      const tokens = allTokens(cls);
      expect(Object.keys(tokens).sort()).toEqual([100, 300, 700, 900].map((n) => `--fancy-p-${role}-${n}`));
      expect(classes(cls, tokens).filter((c) => FIXED.test(c))).toEqual([]);
    }
  });
});

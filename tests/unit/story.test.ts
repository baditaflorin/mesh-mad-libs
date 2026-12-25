import { describe, expect, it } from "vitest";
import { article, renderStory } from "../../src/story";

describe("the story", () => {
  it("fits the article to the word", () => {
    expect(renderStory("It ate a {adjective} {noun}.", ["invisible", "piano"])).toBe(
      "It ate an invisible piano.",
    );
    expect(renderStory("An {animal} came.", ["goat"])).toBe("A goat came.");
    expect(renderStory("A {animal} came.", ["owl"])).toBe("An owl came.");
  });

  it("leaves the other words alone", () => {
    expect(renderStory("The {adjective} {noun} in {place}!", ["old", "ant", "Oradea"])).toBe(
      "The old ant in Oradea!",
    );
    expect(renderStory("Banana {noun}", ["ice"])).toBe("Banana ice");
  });

  it("goes by the sound", () => {
    expect(
      ["hour", "unicorn", "uninvited guest", "umbrella", "euro", "one-eyed cat"].map(article),
    ).toEqual(["an", "a", "an", "an", "a", "a"]);
  });
});

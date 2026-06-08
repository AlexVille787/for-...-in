import { orderByProps } from "../app";

describe("orderByProps", () => {
  test("should return properties in specified order first, then alphabetical", () => {
    const obj = {
      name: "мечник",
      health: 10,
      level: 2,
      attack: 80,
      defence: 40,
    };
    const result = orderByProps(obj, ["name", "level"]);

    expect(result).toEqual([
      { key: "name", value: "мечник" },
      { key: "level", value: 2 },
      { key: "attack", value: 80 },
      { key: "defence", value: 40 },
      { key: "health", value: 10 },
    ]);
  });

  test("should handle empty order array", () => {
    const obj = { b: 2, a: 1, c: 3 };
    const result = orderByProps(obj, []);

    expect(result).toEqual([
      { key: "a", value: 1 },
      { key: "b", value: 2 },
      { key: "c", value: 3 },
    ]);
  });

  test("should handle when order array contains all keys", () => {
    const obj = { name: "мечник", health: 10, level: 2 };
    const result = orderByProps(obj, ["level", "name", "health"]);

    expect(result).toEqual([
      { key: "level", value: 2 },
      { key: "name", value: "мечник" },
      { key: "health", value: 10 },
    ]);
  });

  test("should ignore keys in order that dont exist in object", () => {
    const obj = { name: "мечник", health: 10, level: 2 };
    const result = orderByProps(obj, ["name", "nonexistent", "level"]);

    expect(result).toEqual([
      { key: "name", value: "мечник" },
      { key: "level", value: 2 },
      { key: "health", value: 10 },
    ]);
  });

  test("should handle empty object", () => {
    const obj = {};
    const result = orderByProps(obj, ["name", "level"]);

    expect(result).toEqual([]);
  });
});

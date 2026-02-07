export const PRODUCT_CATALOG = [
  {
    group: "3500 Puffs",
    items: [
      "Manhattan mint",
      "Strawberry Cosmo",
      "Blueberry Razz Ice",
      "Grape Ice",
      "Pineapple Ice",
      "Peach Ice",
      "Polar Energy",
      "Spritz",
    ],
  },
  {
    group: "1500 Puffs",
    items: [
      "Manhattan mint",
      "Strawberry ice",
      "Blueberry ice",
      "Grape ice",
      "Watermelon ice",
    ],
  },
  {
    group: "Nicotine pouches",
    items: [
      "GOAT Crystal ice",
      "GOAT wild cherry",
      "PAZ Berry Frost",
      "PAZ Cool mint",
      "Red Reaper",
      "Hart cold mint",
    ],
  },
];

// helper to flatten into <option> items
export const productOptions = PRODUCT_CATALOG.flatMap((g) =>
  g.items.map((name) => ({ label: `${g.group} — ${name}`, value: `${g.group}|${name}` }))
);

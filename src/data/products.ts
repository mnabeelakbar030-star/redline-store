export type ProductImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};
export type Product = {
  id: string;
  slug: string;
  name: string;
  category: string;
  price: number;
  colors: string[];
  sizes: string[];
  images: ProductImage[];
  badges: string[];
  details: string;
  subtitle: string;
};
const photo = (
  name: string,
  alt: string,
  width = 900,
  height = 1200,
): ProductImage => ({ src: `/images/${name}.jpg`, alt, width, height });
export const editorialImage = photo(
  "editorial",
  "Street-style portrait in a powder-blue coat beside a stone cathedral",
  1600,
  2400,
);
export const journalImage = photo(
  "lookbook",
  "A layered burgundy look in afternoon city light",
  1600,
  1067,
);
const images = {
  overshirt: photo(
    "overshirt",
    "A warm clay bomber jacket displayed on a wooden hanger",
  ),
  trouser: photo(
    "trouser",
    "A cropped street-style portrait of denim jeans with stitched patches",
    900,
    1350,
  ),
  knit: photo("knit", "An ivory knit top on a wooden hanger", 900, 1292),
  tote: photo(
    "tote",
    "A blush-pink shoulder bag with a silver chain on a pale plinth",
    900,
    600,
  ),
  jacket: photo(
    "jacket",
    "A black biker jacket laid flat with its belt and zips",
  ),
  shirt: photo(
    "shirt",
    "A selection of collared shirts laid on wooden boards",
    900,
    600,
  ),
  jersey: photo(
    "jersey",
    "A white short-sleeve T-shirt worn with dark trousers",
    900,
    900,
  ),
  linen: photo(
    "linen",
    "A sleeveless white top styled with relaxed blue jeans",
    900,
    1350,
  ),
  shoes: photo(
    "shoes",
    "A pair of patterned blue heels against a blue backdrop",
    900,
    900,
  ),
  objects: photo(
    "objects",
    "Blue ceramic plates and bowls on a wooden table",
    900,
    600,
  ),
};
const pieces: [
  string,
  string,
  number,
  keyof typeof images,
  string[],
  string[],
][] = [
  [
    "Studio Bomber",
    "Outerwear",
    19000,
    "overshirt",
    ["Clay", "Ink"],
    ["S", "M", "L", "XL"],
  ],
  [
    "Studio Denim",
    "Trousers",
    14000,
    "trouser",
    ["Indigo", "Ink"],
    ["S", "M", "L", "XL"],
  ],
  [
    "Open-Knit Pullover",
    "Knitwear",
    16500,
    "knit",
    ["Oat", "Ink"],
    ["S", "M", "L"],
  ],
  [
    "Sculptural Handbag",
    "Objects",
    22000,
    "tote",
    ["Rose", "Ink"],
    ["One Size"],
  ],
  [
    "Belted Biker Jacket",
    "Outerwear",
    26000,
    "jacket",
    ["Ink"],
    ["S", "M", "L", "XL"],
  ],
  [
    "Everyday Shirt",
    "Shirting",
    12000,
    "shirt",
    ["Chalk", "Slate"],
    ["S", "M", "L", "XL"],
  ],
  [
    "Essential Jersey Tee",
    "Shirting",
    5500,
    "jersey",
    ["Chalk", "Ink"],
    ["S", "M", "L", "XL"],
  ],
  [
    "Sleeveless Studio Top",
    "Shirting",
    8500,
    "linen",
    ["Chalk"],
    ["S", "M", "L"],
  ],
  [
    "Printed Slingbacks",
    "Footwear",
    18000,
    "shoes",
    ["Blue"],
    ["36", "37", "38", "39", "40"],
  ],
  ["Table Study / Bowl", "Objects", 4500, "objects", ["Blue"], ["One Size"]],
  ["Draped Knit Vest", "Knitwear", 12500, "knit", ["Oat"], ["S", "M", "L"]],
  [
    "City Denim",
    "Trousers",
    15500,
    "trouser",
    ["Indigo"],
    ["S", "M", "L", "XL"],
  ],
];
export const products: Product[] = pieces.map(
  ([name, category, price, image, colors, sizes], index) => ({
    id: `piece-${index + 1}`,
    slug: name.toLowerCase().replaceAll(" / ", "-").replaceAll(" ", "-"),
    name,
    category,
    price,
    colors,
    sizes,
    images: [images[image], editorialImage],
    badges: index < 4 ? ["Studio selection"] : [],
    subtitle: [
      "An easy, everyday layer",
      "A considered silhouette",
      "Texture in the everyday",
      "A small study in form",
    ][index % 4],
    details:
      "A sample piece from our imaginary wardrobe. Explore the silhouette, choose a shade, and make it part of your demo edit. Photos are illustrative; options and details are fictional.",
  }),
);
export const findProduct = (id: string) =>
  products.find((product) => product.id === id);

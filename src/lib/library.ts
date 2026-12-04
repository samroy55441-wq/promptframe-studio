import lib1 from "@/assets/lib-1.jpg";
import lib2 from "@/assets/lib-2.jpg";
import lib3 from "@/assets/lib-3.jpg";
import lib4 from "@/assets/lib-4.jpg";
import portrait from "@/assets/examples/portrait.jpg.asset.json";
import motorcycle from "@/assets/examples/motorcycle.jpg.asset.json";
import city from "@/assets/examples/city.jpg.asset.json";
import desert from "@/assets/examples/desert.jpg.asset.json";
import coffeePoster from "@/assets/examples/coffee-brew-poster.jpg.asset.json";
import coffeeVideo from "@/assets/examples/coffee-brew-preview.mp4.asset.json";
import flowerPoster from "@/assets/examples/flower-video-poster.jpg.asset.json";
import flowerVideo from "@/assets/examples/flower-video-preview.mp4.asset.json";

export type LibraryCredit = {
  source: string;
  creator: string;
  license: string;
  sourceUrl: string;
  licenseUrl?: string;
};

export type PromptItem = {
  id: string;
  title: string;
  image: string;
  video?: string;
  prompt: string;
  negative?: string;
  style: string;
  tags: string[];
  attribution?: LibraryCredit;
};

export const REAL_EXAMPLES: PromptItem[] = [
  {
    id: "coffee-break-portrait",
    title: "A Quiet Coffee Break",
    image: portrait.url,
    style: "Monochrome portrait",
    tags: ["portrait", "coffee", "black and white", "editorial", "photo"],
    prompt: "intimate black-and-white close-up portrait of a woman sipping from an oversized white ceramic coffee cup, eyes gently closed, loose dark hair framing her face, softly blurred café background, natural window light, rich tonal contrast, fine film grain, shallow depth of field, candid editorial photography",
    attribution: {
      source: "Wikimedia Commons",
      creator: "Kunal Agarwal",
      license: "CC BY-SA 4.0",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Woman_drinking_coffee.jpg",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    },
  },
  {
    id: "bmw-r12s-showroom",
    title: "BMW R12S Showroom Study",
    image: motorcycle.url,
    style: "Studio product photo",
    tags: ["motorcycle", "product", "orange", "studio", "photo"],
    prompt: "three-quarter front view of an orange-and-black retro road motorcycle displayed indoors, sculpted fuel tank, round headlamp, polished chrome engine and exhaust, front wheel turned slightly toward camera, clean pale showroom backdrop, soft even studio lighting, crisp commercial product photography",
    attribution: {
      source: "Wikimedia Commons",
      creator: "Franken-Guzzista",
      license: "CC0",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:BMW_R12S_2025.jpg",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
    },
  },
  {
    id: "chateau-frontenac-night",
    title: "Old Quebec After Dark",
    image: city.url,
    style: "Night cityscape",
    tags: ["city", "night", "architecture", "lights", "photo"],
    prompt: "wide night cityscape of historic Quebec City with the Château Frontenac rising above the old town, warmly lit streets and rooftops in the foreground, deep indigo sky, colorful lights on the hotel, distant riverfront glow, balanced long-exposure detail, realistic travel photography",
    attribution: {
      source: "Wikimedia Commons",
      creator: "Wilfredo Rodríguez (Wilfredor)",
      license: "CC0",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Chateau_Frontenac_illuminated_at_night_in_Quebec_City.jpg",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
    },
  },
  {
    id: "utah-dunes-sunset",
    title: "Dunes Beneath the Wasatch",
    image: desert.url,
    style: "Desert landscape",
    tags: ["landscape", "dunes", "Utah", "mountains", "photo"],
    prompt: "sweeping Utah sand dunes at dusk with smooth wind-shaped ridgelines filling the foreground, long cool shadows across pale rose sand, distant Wasatch mountains glowing pink beneath a soft lavender-blue sky, serene open composition, natural color, crisp landscape photography",
    attribution: {
      source: "Wikimedia Commons",
      creator: "Bureau of Land Management - Utah / Bob Wick",
      license: "Public domain",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Utah_Dunes_Landscape_-_West_Desert_District.jpg",
    },
  },
  {
    id: "coffee-syphon-video",
    title: "Coffee Syphon Preparation",
    image: coffeePoster.url,
    video: coffeeVideo.url,
    style: "Coffee-making film",
    tags: ["video", "coffee", "syphon", "grinder", "process"],
    prompt: "a close-up coffee-making sequence beginning with a modern burr grinder on a light countertop, measured grounds prepared for a glass syphon brewer, tactile buttons and clear glass equipment in focus, calm deliberate movement, soft indoor daylight, neutral tones, shallow depth of field, polished documentary food cinematography",
    attribution: {
      source: "Wikimedia Commons",
      creator: "Coffee Circle",
      license: "CC BY 3.0",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:How_to_brew_Coffee_using_the_laws_of_physics_-_with_the_Hario_Syphon_Technica.webm",
      licenseUrl: "https://creativecommons.org/licenses/by/3.0/",
    },
  },
  {
    id: "flower-bloom-video",
    title: "A Flower in Bloom",
    image: flowerPoster.url,
    video: flowerVideo.url,
    style: "Macro nature film",
    tags: ["video", "flower", "macro", "nature", "timelapse"],
    prompt: "macro time-lapse of a vivid red flower opening among small green leaves, delicate petals unfolding against a softly blurred garden, steady close camera, natural daylight, gentle color contrast, fine botanical detail, quiet and graceful nature cinematography",
    attribution: {
      source: "MDN Web Docs sample",
      creator: "Original creator not listed",
      license: "CC0",
      sourceUrl: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/video",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
    },
  },
];

export const LIBRARY: PromptItem[] = [
  ...REAL_EXAMPLES,
  {
    id: "neon-alley",
    title: "Neon Alley Portrait",
    image: lib1,
    style: "Cinematic street",
    tags: ["portrait", "neon", "night", "film"],
    prompt:
      "cinematic portrait of a young woman glancing over her shoulder in a narrow Tokyo alley at night, wet asphalt reflecting magenta and teal neon signs, red paper lanterns, black leather jacket, rain-soaked hair, shot on 35mm, 50mm f/1.4, shallow depth of field, bokeh, moody color grading, Kodak Portra 800 film grain, ultra detailed, 8k",
    negative: "blurry, extra fingers, distorted face, low contrast, watermark",
  },
  {
    id: "amber-perfume",
    title: "Amber Perfume Still",
    image: lib2,
    style: "Luxury product",
    tags: ["product", "minimal", "sunlight", "editorial"],
    prompt:
      "minimal luxury product photography of an amber glass perfume bottle with black cap resting on a raw travertine stone cube, warm beige backdrop, soft golden morning sunlight casting long palm leaf shadows, editorial still life, high-end advertising, medium format camera, crisp focus, neutral earthy palette",
    negative: "clutter, harsh flash, reflections, text artifacts",
  },
  {
    id: "floating-island",
    title: "Floating Island Dream",
    image: lib3,
    style: "Fantasy matte painting",
    tags: ["fantasy", "landscape", "clouds", "golden hour"],
    prompt:
      "surreal floating rock island with a tiny white cottage and lush trees, waterfall pouring off the edge into a sea of pastel pink clouds, distant mountain peaks, setting sun at golden hour, dreamy atmosphere, matte painting, soft volumetric light, highly detailed, fantasy concept art",
    negative: "dark, gloomy, low detail, oversaturated",
  },
  {
    id: "fox-astronaut",
    title: "Clay Fox Astronaut",
    image: lib4,
    style: "3D clay render",
    tags: ["3d", "cute", "character", "space"],
    prompt:
      "adorable 3D clay render of a fox astronaut sitting on the cratered moon surface, glass bubble helmet, cream and orange spacesuit, small retro rocket and planet flag behind, earth in a lavender sky, soft studio lighting, pastel orange and lavender palette, Pixar style, claymation texture, octane render",
    negative: "realistic fur, scary, dark lighting, deformed",
  },
];
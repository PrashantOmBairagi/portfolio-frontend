import { SITE_URL } from "@/lib/site";

export const PHOTOS_PATH = "/photos";
export const PHOTOS_URL = `${SITE_URL}${PHOTOS_PATH}`;

export const PHOTO_PAGE_TITLE =
  "Photos of Prashant Bairagi — Portraits & Himalayas";
export const PHOTO_PAGE_DESCRIPTION =
  "Photo archive of Prashant Bairagi, Java backend engineer from Jabalpur: portraits, school farewell memories, and Himalayan treks to Chandrashila and Chaukhamba.";
export const PHOTO_PAGE_OG_IMAGE = "/photos/prashant-bairagi-photos-og.jpg";

export const INSTAGRAM_PROFILE_URL = "https://www.instagram.com/prashantbairagi_/";
const INSTAGRAM = INSTAGRAM_PROFILE_URL.replace(/\/$/, "");

export interface Photo {
  id: string;
  src: string;
  width: number;
  height: number;
  alt: string;
  title: string;
  caption: string;
  credit?: string;
  /** Clearly shows Prashant's face; used for Person.image in structured data. */
  featuresPerson?: boolean;
  sourceUrl: string;
  date: string;
}

export interface PhotoCollection {
  id: string;
  index: string;
  title: string;
  meta: string;
  description: string;
  photos: Photo[];
}

export const PHOTO_COLLECTIONS: PhotoCollection[] = [
  {
    id: "chandrashila",
    index: "01",
    title: "Chandrashila, Himalayas",
    meta: "March 2026 · Garhwal, Uttarakhand",
    description:
      "A winter ride into the Garhwal Himalayas and the climb to Chandrashila, with Nanda Devi, Chaukhamba, and Bhagirathi on the skyline.",
    photos: [
      {
        id: "chandrashila-nanda-devi-cover",
        src: "/photos/prashant-bairagi-chandrashila-nanda-devi-cover.webp",
        width: 1080,
        height: 1350,
        title: "Nanda Devi, magazine cover",
        alt: "Prashant Bairagi in a dark green winter jacket, patterned scarf, and camouflage gloves standing on snow, edited as a VOGUE Italia magazine cover titled “The Mighty View Of Nanda Devi Peak” with a Himalayan peak behind him",
        caption:
          "A magazine-cover edit from the Chandrashila trek, with Nanda Devi behind.",
        featuresPerson: true,
        sourceUrl: `${INSTAGRAM}/p/DVcA0SDDZie/?img_index=1`,
        date: "2026-03-03",
      },
      {
        id: "himalaya-motorcycle-ride",
        src: "/photos/prashant-bairagi-himalaya-motorcycle-ride.webp",
        width: 1080,
        height: 1350,
        title: "The ride in",
        alt: "Rider's view from a motorcycle on a wet Himalayan mountain road, with an inset photo of three friends and motorcycles at a lakeside temple and the line “in the end, we'll become a story”",
        caption:
          "The ride into the Garhwal hills, with a lakeside temple stop and the crew.",
        sourceUrl: `${INSTAGRAM}/p/DVcA0SDDZie/?img_index=2`,
        date: "2026-03-03",
      },
      {
        id: "chandrashila-summit-view",
        src: "/photos/prashant-bairagi-chandrashila-summit-view.webp",
        width: 1080,
        height: 1350,
        title: "Allow yourself enough time",
        alt: "Snow-covered Himalayan peaks above a rocky summit ridge at Chandrashila, with a small shrine draped in prayer flags and a bowl of noodles pictured in the foreground",
        caption:
          "The Chandrashila summit shrine, snow peaks, and a bowl of noodles at altitude, under the line “Allow yourself enough time”.",
        sourceUrl: `${INSTAGRAM}/p/DVcA0SDDZie/?img_index=4`,
        date: "2026-03-03",
      },
      {
        id: "himalaya-road-trip-collage",
        src: "/photos/prashant-bairagi-himalaya-road-trip-collage.webp",
        width: 1080,
        height: 1350,
        title: "Film strip from the road",
        alt: "Himalayan road-trip collage with film-strip photos of terraced hills, a mountain dog, four friends standing in snow, and Prashant Bairagi sitting on a snowy ridge, with a motorcycle parked to the left",
        caption:
          "Film-strip memories from the trip: terraced hills, a mountain dog, and the crew above the snow line.",
        featuresPerson: true,
        sourceUrl: `${INSTAGRAM}/p/DVcA0SDDZie/?img_index=5`,
        date: "2026-03-03",
      },
      {
        id: "chaukhamba-view",
        src: "/photos/prashant-bairagi-chaukhamba-himalaya-view.webp",
        width: 1070,
        height: 1337,
        title: "Antisocial on the ridge",
        alt: "Prashant Bairagi in glasses, a green winter jacket, and patterned scarf standing on snow and looking out toward the labelled Bhagirathi-1 and Chaukhamba peaks, with “ANTISOCIAL” written across the mountainside",
        caption:
          "Chandrashila ridge views of Chaukhamba and Bhagirathi-1, stamped “ANTISOCIAL”.",
        featuresPerson: true,
        sourceUrl: `${INSTAGRAM}/p/DVcA0SDDZie/?img_index=6`,
        date: "2026-03-03",
      },
    ],
  },
  {
    id: "zindagi-na-milegi-dobara",
    index: "02",
    title: "Zindagi Na Milegi Dobara",
    meta: "December 2025 · Poster edit",
    description:
      "A Christmas poster edit with the crew, styled after Zindagi Na Milegi Dobara.",
    photos: [
      {
        id: "znmd-poster",
        src: "/photos/prashant-bairagi-zindagi-na-milegi-dobara-poster.webp",
        width: 1440,
        height: 1920,
        title: "The CFIVE cut",
        alt: "Zindagi Na Milegi Dobara movie-poster edit with five friends in jackets and sunglasses against a blue sky, titled “Zindagi Na Milegi Dobara” and crediting Prashant Bairagi among the cast",
        caption:
          "A Christmas poster edit with the crew, styled after Zindagi Na Milegi Dobara.",
        featuresPerson: true,
        sourceUrl: `${INSTAGRAM}/p/DSsQNtHgmXG/`,
        date: "2025-12-25",
      },
    ],
  },
  {
    id: "dapper-on-land",
    index: "03",
    title: "Dapper on land",
    meta: "December 2024",
    description:
      "A December afternoon standing ankle-deep in still water, sunglasses on.",
    photos: [
      {
        id: "standing-in-water",
        src: "/photos/prashant-bairagi-standing-in-water.webp",
        width: 1440,
        height: 1080,
        title: "Unstoppable on water",
        alt: "Prashant Bairagi in sunglasses, a striped shirt, and black trousers standing ankle-deep in blue water with a small green island behind him",
        caption: "“Dapper on land, unstoppable on water.”",
        featuresPerson: true,
        sourceUrl: `${INSTAGRAM}/p/DDTgox9C_yI/`,
        date: "2024-12-07",
      },
    ],
  },
  {
    id: "above-the-fields",
    index: "04",
    title: "Above the fields",
    meta: "January 2024 · Jabalpur",
    description:
      "A golden-hour portrait on a terrace above the fields, with the sun dropping behind the treeline.",
    photos: [
      {
        id: "terrace-portrait",
        src: "/photos/prashant-bairagi-terrace-portrait-jabalpur.webp",
        width: 1080,
        height: 788,
        title: "Golden hour",
        alt: "Prashant Bairagi leaning on a terrace railing in a grey and black jacket, with green fields and trees behind him at sunset",
        caption:
          "“A good traveler has no fixed plans, and is not intent on arriving.”",
        credit: "@vivek.choure.1705",
        featuresPerson: true,
        sourceUrl: `${INSTAGRAM}/p/C2sS1q1vgfC/`,
        date: "2024-01-29",
      },
    ],
  },
  {
    id: "farewell-2k22",
    index: "05",
    title: "Farewell 2K22",
    meta: "January 2022 · Ascent Public Higher Secondary School",
    description:
      "Four frames from Farewell 2K22 at Ascent Public Higher Secondary School, where the Class of 2022 said goodbye in suits and sarees.",
    photos: [
      {
        id: "farewell-2k22-group",
        src: "/photos/prashant-bairagi-farewell-2k22-group.webp",
        width: 1440,
        height: 874,
        title: "The C5, Farewell 2K22",
        alt: "Group of eight students in formal suits and a beige saree posing at Farewell 2K22, with “FAREWELL 2K22 THE C5” printed across the bottom",
        caption:
          "The C5 on stage for Farewell 2K22 at Ascent Public Higher Secondary School.",
        sourceUrl: `${INSTAGRAM}/p/CYTp3o1Fe3c/?img_index=1`,
        date: "2022-01-04",
      },
      {
        id: "farewell-2k22-friends-selfie",
        src: "/photos/prashant-bairagi-farewell-2k22-friends-selfie.webp",
        width: 1440,
        height: 655,
        title: "The whole class",
        alt: "Packed group selfie of students in formal suits and sarees at Farewell 2K22, with red curtains and gold “22” balloons behind them",
        caption: "A crowded group selfie from the Farewell 2K22 evening.",
        sourceUrl: `${INSTAGRAM}/p/CYTp3o1Fe3c/?img_index=4`,
        date: "2022-01-04",
      },
      {
        id: "farewell-2k22-teacher-selfie",
        src: "/photos/prashant-bairagi-farewell-2k22-teacher-selfie.webp",
        width: 1010,
        height: 1254,
        title: "One for the classroom",
        alt: "Prashant Bairagi in a blue suit taking a phone selfie with a teacher in a grey blazer at the school farewell",
        caption: "A selfie with a teacher before the farewell wrapped up.",
        featuresPerson: true,
        sourceUrl: `${INSTAGRAM}/p/CYTp3o1Fe3c/?img_index=9`,
        date: "2022-01-04",
      },
      {
        id: "farewell-2k22-selfie",
        src: "/photos/prashant-bairagi-farewell-2k22-selfie.webp",
        width: 1205,
        height: 725,
        title: "One last frame",
        alt: "Close-up selfie of Prashant Bairagi smiling in a dark blazer in the foreground, with friends in blazers and sarees behind him at the Farewell 2K22 school event",
        caption: "The last selfie from Farewell 2K22.",
        featuresPerson: true,
        sourceUrl: `${INSTAGRAM}/p/CYTp3o1Fe3c/?img_index=10`,
        date: "2022-01-04",
      },
    ],
  },
];

export const ALL_PHOTOS: Photo[] = PHOTO_COLLECTIONS.flatMap(
  (collection) => collection.photos,
);

export const PERSON_PHOTOS: Photo[] = ALL_PHOTOS.filter(
  (photo) => photo.featuresPerson,
);

import type { ImageName } from "@/lib/images";

type FeaturedBed = {
  wrapperClass: string;
  captionClass: string;
  name: string;
  category: string;
  photo: ImageName;
  thumb: ImageName;
  interaction: string;
  sizes: string;
  thumbSizes: string;
};
type Wood = {
  title: string;
  image: ImageName;
  description: string;
  interaction: string;
};
type Credit = {
  number: string;
  media: string;
  byline: string;
  url: string;
  image: ImageName;
  sizes: string;
  divider: string;
  interaction: string;
  iconId: string;
};

export const featuredBeds = {
  floreur: {
    wrapperClass: "wrapper is-explore",
    captionClass: "column is-explore-info",
    name: "Floreur Grand",
    category: "double beds",
    photo: "floreurRoom",
    thumb: "floreurThumb",
    interaction: "5e4a6520-5269-b192-011b-3b82f70dba82",
    sizes: "100vw",
    thumbSizes: "(max-width: 479px) 86vw, (max-width: 991px) 300px, 380px",
  },
  jura: {
    wrapperClass: "wrapper is-horizontal-scroll",
    captionClass: "column is-explore-info-right",
    name: "jura Grand",
    category: "double beds",
    photo: "juraRoom",
    thumb: "juraThumb",
    interaction: "f668ce73-b4ae-ebee-d80e-dbe5c4bfbcb3",
    sizes: "100vw",
    thumbSizes: "(max-width: 479px) 79vw, 380px",
  },
} satisfies Record<string, FeaturedBed>;

export const woods: Wood[] = [
  {
    title: "01. Walnut",
    image: "walnut",
    description:
      "Walnut’s deep brown and dark coloring makes it a premier choice. It’s a fine-grained wood that can be stained easily and looks great when polished. Though it’s one of the more expensive hardwoods, its beautiful appearance makes it worth.",
    interaction: "07e34d62-9007-31fb-64db-b8dc8e5275a7",
  },
  {
    title: "02. Pine",
    image: "pine",
    description:
      "Pine is generally an indoor wood unless it’s been treated for outdoor use. Pine can be stained, painted or finished. There are many different types of wood for furniture, and pine is an excellent choice.",
    interaction: "6a70b8cb-9557-f7b2-4ff6-5f64b85c1494",
  },
  {
    title: "03. Redwood",
    image: "redwood",
    description:
      "Redwood is fairly soft and has a reddish tint. It comes from redwood trees, which have a straight grain. The wood is easy to cut and form to the shape and length you require.",
    interaction: "48390d96-27c3-9a92-c494-0288b4503a7a",
  },
  {
    title: "04. Mahagony",
    image: "mahagony",
    description:
      "Mahogany has a tint ranging from reddish-brown to deep-red. It’s fairly soft compared to other softwoods. The wood has a straight grain and a medium texture.",
    interaction: "782abab4-7c17-b037-38e7-da9cb5c5cfec",
  },
  {
    title: "05. Birch",
    image: "birch",
    description:
      "Birch is one of the harder types of hardwood, with yellow and white varieties. White birch has a lighter color and looks similar to maple. Yellow birch has a pale yellow appearance, with a reddish-brown tint in the heartwood.",
    interaction: "36bfe94d-29b1-fa5a-8eca-1d9c81bf58c4",
  },
];

export const credits: Credit[] = [
  {
    number: "01",
    media: "Image",
    byline: "Unsplash / dada_design",
    url: "https://unsplash.com/de/fotos/ein-grosses-bett-in-einem-schlafzimmer-neben-einem-stuhl-YmtlGsmTcgk",
    image: "vengDetail",
    sizes: "(max-width: 991px) 100vw, 288px",
    divider: "daeac5f0-26ae-1ce0-d717-05379839bef7",
    interaction: "ffd16fd1-4610-00dc-442b-4711b58dee2b",
    iconId: "w-node-_4faa1d6c-627f-dec7-2e13-414bc28444f7-9e09d35b",
  },
  {
    number: "02",
    media: "Image",
    byline: "Unsplash / Hemant Kanojiya",
    url: "https://unsplash.com/de/fotos/ein-schlafzimmer-mit-einem-bett-und-einem-deckenventilator-gFq5pVpXzf8",
    image: "presleyDetail",
    sizes: "(max-width: 991px) 100vw, 288px",
    divider: "ab4906f4-9b39-d0bd-cf9b-a6acf274e8b6",
    interaction: "ab4906f4-9b39-d0bd-cf9b-a6acf274e8ae",
    iconId: "w-node-ab4906f4-9b39-d0bd-cf9b-a6acf274e8b5-9e09d35b",
  },
  {
    number: "03",
    media: "Image",
    byline: "Unsplash / iwood",
    url: "https://unsplash.com/de/fotos/%EC%B9%A8%EC%8B%A4%EC%97%90-%ED%9A%8C%EC%83%89-%EC%B9%A8%EB%8C%80-R5v8Xtc0ecg",
    image: "heroRoom",
    sizes: "(max-width: 991px) 100vw, 288px",
    divider: "468f2691-b356-d439-3f13-66925988ca4d",
    interaction: "468f2691-b356-d439-3f13-66925988ca45",
    iconId: "w-node-_468f2691-b356-d439-3f13-66925988ca4c-9e09d35b",
  },
  {
    number: "05",
    media: "Image",
    byline: "Unsplash / Bilal Mansuri",
    url: "https://unsplash.com/de/@itsbilalmn",
    image: "caseInteriorOne",
    sizes: "(max-width: 991px) 100vw, 288px",
    divider: "aeb28892-0aea-9914-57f6-258fe826786b",
    interaction: "aeb28892-0aea-9914-57f6-258fe8267863",
    iconId: "w-node-aeb28892-0aea-9914-57f6-258fe826786a-9e09d35b",
  },
  {
    number: "06",
    media: "Image",
    byline: "Unsplash / Ted Balmer",
    url: "https://unsplash.com/de/fotos/braun-weisse-abstrakte-malerei-htIJDmawTLE",
    image: "walnut",
    sizes: "(max-width: 991px) 100vw, 288px",
    divider: "e7f4440d-01cb-2e51-2488-26c1ab283787",
    interaction: "e7f4440d-01cb-2e51-2488-26c1ab28377f",
    iconId: "w-node-e7f4440d-01cb-2e51-2488-26c1ab283786-9e09d35b",
  },
  {
    number: "07",
    media: "Image",
    byline: "Unsplash / Solen Feyissa",
    url: "https://unsplash.com/de/fotos/braune-und-schwarze-abstrakte-malerei-IEhZpXUr9cc",
    image: "redwood",
    sizes: "(max-width: 991px) 100vw, 288px",
    divider: "d8e72c06-102e-bb7d-2f7f-38d7633c4047",
    interaction: "d8e72c06-102e-bb7d-2f7f-38d7633c403f",
    iconId: "w-node-d8e72c06-102e-bb7d-2f7f-38d7633c4046-9e09d35b",
  },
  {
    number: "08",
    media: "Image",
    byline: "Unsplash / Marina Reich",
    url: "https://unsplash.com/de/fotos/braune-und-schwarze-holzoberflache-HYZLZYJfkIk",
    image: "birch",
    sizes: "(max-width: 991px) 100vw, 288px",
    divider: "8ee6e78e-7ac6-cc87-635f-3a84ae36511f",
    interaction: "8ee6e78e-7ac6-cc87-635f-3a84ae365117",
    iconId: "w-node-_8ee6e78e-7ac6-cc87-635f-3a84ae36511e-9e09d35b",
  },
  {
    number: "09",
    media: "Image",
    byline: "Unsplash / Mockup Graphics",
    url: "https://unsplash.com/de/fotos/braunes-holz-rundtischdekor-Rc1mMjR6bbo",
    image: "woodBowlDetail",
    sizes: "(max-width: 991px) 100vw, 288px",
    divider: "7aa871c5-4b9a-833b-119e-170f0b40aa11",
    interaction: "7aa871c5-4b9a-833b-119e-170f0b40aa09",
    iconId: "w-node-_7aa871c5-4b9a-833b-119e-170f0b40aa10-9e09d35b",
  },
  {
    number: "10",
    media: "Image",
    byline: "Unsplash / Ashkan Forouzani",
    url: "https://unsplash.com/de/fotos/%EA%B0%88%EC%83%89%EA%B3%BC-%ED%9D%B0%EC%83%89-%EC%A7%80%EC%97%AD-%EA%B9%94%EA%B0%9C-cyp7GkqF6b8",
    image: "pine",
    sizes: "(max-width: 991px) 100vw, 288px",
    divider: "88baf716-d886-b572-6622-61db781c08a8",
    interaction: "88baf716-d886-b572-6622-61db781c08a0",
    iconId: "w-node-_88baf716-d886-b572-6622-61db781c08a7-9e09d35b",
  },
  {
    number: "11",
    media: "Image",
    byline: "Unsplash / Stephanie Moody",
    url: "https://unsplash.com/de/fotos/%EB%B2%A0%EC%9D%B4%EC%A7%80%EC%83%89-%EB%82%98%EB%AC%B4-%EB%B2%BD-0H2v0Uec7Zk",
    image: "mahagony",
    sizes: "(max-width: 991px) 100vw, 288px",
    divider: "fbfee5fa-216c-b373-7eae-e98b7712163d",
    interaction: "fbfee5fa-216c-b373-7eae-e98b77121635",
    iconId: "w-node-fbfee5fa-216c-b373-7eae-e98b7712163c-9e09d35b",
  },
  {
    number: "12",
    media: "Image",
    byline: "Freepik / vecstock",
    url: "https://www.freepik.com/free-ai-image/luxury-hotel-suite-modern-elegance-illuminated-naturally-generated-by-ai_41317369.htm#page=3&query=bed&position=3&from_view=search&track=sph",
    image: "floreurRoom",
    sizes: "(max-width: 991px) 100vw, 288px",
    divider: "d5f2fae0-d3d8-a5e5-271c-c567c7b70b6d",
    interaction: "d5f2fae0-d3d8-a5e5-271c-c567c7b70b65",
    iconId: "w-node-d5f2fae0-d3d8-a5e5-271c-c567c7b70b6c-9e09d35b",
  },
  {
    number: "13",
    media: "Font",
    byline: "SilverStag / WARM STORIES",
    url: "https://www.silverstag.design/l/warm-stories-free-summer-inspired-sans-font?layout=profile",
    image: "typeSpecimen",
    sizes: "(max-width: 991px) 100vw, 288px",
    divider: "364c1637-d237-c840-f789-d28036c50844",
    interaction: "364c1637-d237-c840-f789-d28036c5083c",
    iconId: "w-node-_364c1637-d237-c840-f789-d28036c50843-9e09d35b",
  },
];

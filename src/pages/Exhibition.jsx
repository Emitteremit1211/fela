import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, MotionConfig } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Clock,
  Accessibility,
  MapPin,
  Ticket,
  Users,
} from "lucide-react";

/* -------------------------------------------------------------------------- */
/*  IMAGE SOURCES                                                             */
/* -------------------------------------------------------------------------- */

const images = {
  // All images are local, inside the public folder
  felaOne: "/Fela-Lives.JPG",
  felabrationFlyer: "/fela-2.png",

  earlyYears: "/Early-Years.jpg",
  funmilayo: "/Funmilayo-Ransome-Kuti.jpg",
  lagosBaby: "/Lagos-Baby.jpg",
  stateWithinState: "/State-within-a-State.jpg",
  felaByDesign: "/Fela-by-Design.png",
  stateVisit: "/State-vist.png",
  felaOnTour: "/Fela-on-Tour.jpg",
  felaInIlorin: "/Fela-in-Ilorin.jpg",
  fela: "/fela-1.jpg",
  // felainilorin: "/Fela-in-ilorin.jpg"
};

/* -------------------------------------------------------------------------- */
/*  CHAPTER DATA                                                              */
/* -------------------------------------------------------------------------- */

const Section = [
  {
    number: "01",
    title: "Early Years",
    story:
      "Olufela Olusegun Oludotun Ransome-Kuti was born in 1938 in Abeokuta, into a family deeply connected to music, education, and social activism. His grandfather, Reverend Josiah Jesse Ransome-Kuti, was a pioneering composer of Yoruba Christian hymns, while his father, Reverend Israel Oludotun Ransome-Kuti, was a school principal and leader of the Nigeria Union of Teachers. His mother, Dr. Funmilayo Ransome-Kuti, was a prominent nationalist and women’s rights activist whose struggles against colonial rule and injustice, particularly through the Abeokuta Women’s Union, helped shape Fela’s early understanding of resistance and self-expression. Introduced to music at an early age, Fela began playing piano and engaging with Lagos’s highlife scene before leaving Nigeria in 1958 to study music at Trinity College of Music, London; he returned in 1963 with a strong foundation in jazz, trumpet performance, and musical arrangement.",
    image: images.earlyYears,
    imageAlt: "Rev. I.O. Ransome-Kuti's children",
    imageCredit:
      "Image-Credit: Rev. I.O. Ransome-Kuti's children. Behind: Olikoye and Dolupo. Front: Fela. Beko on a stool, 1941.",
    dark: false,
  },
  {
    number: "02",
    title: "Funmilayo Anikulapo-Kuti",
    story:
      "Born in Abeokuta in 1900, Funmilayo Ransome-Kuti grew up in a family shaped by education, Christianity and public service. After studying in England and returning to Nigeria to teach, she became a leading advocate for women’s rights, organising through the Abeokuta Women’s Union to challenge unfair taxation, colonial rule and women’s exclusion from political decision-making. Her activism extended beyond Abeokuta into Nigeria’s nationalist movement and international campaigns for women’s rights, peace and independence, while also influencing her son Fela’s political consciousness and musical development. In 1977, during the military attack on Kalakuta Republic, she was thrown from an upper-floor window and sustained serious injuries, dying in April 1978; her legacy remains rooted in the women she mobilised and her fight for political and economic participation.",
    image: images.funmilayo,
    imageAlt: "Funmilayo Ransome-Kuti, 1959",
    imageCredit:
      "Image-Credit: Matthew Faji. Funmilayo Ransome-Kuti, 1959. Baileys African History Archive / african.pictures",
    dark: true,
  },
  {
    number: "03",
    title: "Lagos Baby",
    story:
      "Lagos was central to Fela’s musical and political development, particularly during the years following independence in 1960, when rapid urban expansion, growing wealth and deep social inequalities shaped everyday life. His early musical influences included highlife musician Victor Olaiya and jazz, which informed Koola Lobitos, while his 1969 visit to the United States exposed him to Black liberation politics and contributed to the development of Afrobeat. Through the Afrika Shrine and Kalakuta Republic, Fela established spaces for performance, communal living and political expression, using music to address the realities of Lagos and challenge the Nigerian state. Photographs by Tola Odukoya, Ugochukwu Emebiriodo and Logor Oluwamuyiwa offer different views of the city, from Fela’s early years and the rhythms of public life to the everyday encounters, expressions and relationships that continue to shape Lagos.",
    image: images.lagosBaby,
    imageAlt: "No Food 4 Lazy Woman, 2026",
    imageCredit:
      "Image-Credit: Ugochukwu Emebiriodo. No Food 4 Lazy Woman, 2026. © Ugochukwu Emebiriodo",
    dark: false,
  },
  {
    number: "04",
    title: "State Within A State",
    story:
      "The Afrika Shrine and Kalakuta Republic were two connected spaces through which Fela expressed his political, spiritual and social ideas. The Shrine was a public space where Africa 70 performed several nights a week, combining music with yabis, Fela’s spoken political commentary on corruption, colonialism and Nigerian society, alongside Pan-African and Yoruba spiritual references. Kalakuta Republic, on the other hand, was his home, a communal space and the centre of his activities, housing a clinic, printing operation and the people who lived and worked around him, including his family, band members and the Queens. Together, both spaces formed what Fela called a state within a state, offering an alternative way of living and organising outside established structures while bringing him into repeated confrontation with the Nigerian authorities.",
    image: images.stateWithinState,
    imageAlt: "Fela’s Queens",
    imageCredit: "Image-Credit: Bernard Matussière. Fela’s Queens. © Bernard Matussière",
    dark: true,
  },
  {
    number: "05",
    title: "Fela by Design",
    story:
      "Fela’s identity extended beyond music into his clothing, performances and album covers, with artists such as Lemi Ghariokwu using illustration, typography and satire to translate his ideas into visual form. Photographs by Rico D’Rozario document Fela and the Kalakuta Queens during their European performances, capturing the dress, movement and collective presence that shaped his stage identity. Artists such as Weyinmi Atigbi, whose encounters with Fela at the University of Ife influenced his later works, and Williams Chechet, whose work was commissioned for this exhibition, offer different interpretations of his image through painting, pattern and digital composition. Together, these works show how photography, illustration and contemporary art have continued to shape and reinterpret Fela’s visual identity across generations.",
    image: images.felaByDesign,
    imageAlt: "When the Fists Become Flowers, 2026",
    imageCredit:
      "Image-Credit: Williams Chechet. When the Fists Become Flowers, 2026. © Williams Chechet / Courtesy of June Creative Art Advisory (JCAA) for Fela Anikulapo-Kuti: A Retrospective.",
    dark: false,
  },
  {
    number: "06",
    title: "State V. Fela",
    story:
      "By the early 1970s, political criticism had become central to Fela’s music, as he adopted the name Anikulapo and used songs such as Why Black Man Dey Suffer, Black Man’s Cry and Zombie to challenge colonial legacies, corruption and military authority. His outspoken criticism, expressed through his music, interviews and yabis, brought repeated arrests, detentions and police and military raids, turning Kalakuta Republic into a direct challenge to the Nigerian state. In February 1977, following the popularity of Zombie, soldiers attacked and burned Kalakuta, assaulting residents and throwing his mother, Funmilayo Anikulapo-Kuti, from an upper-floor window, leaving her seriously injured. The attack intensified Fela’s opposition to the government, and the destruction, injuries and losses became subjects of his subsequent songs, through which he continued to confront state violence and demand accountability.",
    image: images.stateVisit,
    imageAlt: "Fela injured and performing on stage following a police raid, 1974",
    imageCredit:
      "Image-Credit: Fela injured and performing on stage following a police raid on his home, November 1974. Punch Newspaper Archive",
    dark: true,
  },
  {
    number: "07",
    title: "Fela on Tour",
    story:
      "Touring took Fela’s music beyond Lagos, connecting audiences across Nigeria and internationally, with performances in Kwara, Kaduna, Kano and Plateau, including a show at the Niger Hotel in Ilorin on 30 August 1971. Photographs by Bernard Matussière, Rico D’Rozario and David Corio document his performances across Paris, London, Brussels and Amsterdam, capturing Fela alongside his musicians, dancers and the Kalakuta Queens. Beyond the stage, touring also created opportunities for cultural exchange and new relationships, as seen in Andy Warhol’s photographs of Fela with Keith Haring, Grace Jones, Jean-Michel Basquiat and others at Mr. Chow in New York in June 1986. Together, these photographs trace the growth of Fela’s international audience and the connections his music established across music, performance and visual art.",
    image: images.felaOnTour,
    imageAlt:
      "Keith Haring, Grace Jones, Fela Kuti, Jean-Michel Basquiat, and Friends at Mr. Chow, New York, 1986",
    imageCredit:
      "Image-Credit: Andy Warhol (American, 1928–1987). Keith Haring, Grace Jones, Fela Kuti, Jean-Michel Basquiat, and Friends at Mr. Chow, New York, 1986. Image and artwork reproduced © 2026 courtesy The Andy Warhol Foundation for the Visual Arts, Inc. / Licensed by Artists Rights Society (ARS), New York",
    dark: false,
  },
  {
    number: "08",
    title: "Fela Lives",
    story:
      "Fela Anikulapo-Kuti died on 2 August 1997 at the age of 58, but his funeral, which brought thousands into the streets of Lagos, marked the beginning of a continuing legacy, captured in his son Seun’s declaration: “F-E-L-A, For Ever Lives Africa.” Through his sons, Femi and Seun, Afrobeat has continued across generations, while photographs, family documents and tributes place his legacy within a longer history of the Ransome-Kuti family. Beyond the family, institutions and events such as the New Afrika Shrine and Felabration, alongside books, films, music and international recognition, continue to celebrate and engage with his work. Through photographs, archival documents and audiovisual materials, this section explores how Fela’s music, ideas and challenges to power continue to reach new audiences and inspire new creative expressions.",
    image: images.felaOne,
    imageAlt: "Fela’s Obituary, 1997",
    imageCredit:
      "Image-Credit: Weyinmi Atigbi. Fela’s Obituary, 1997. The Young Art Crafts Foundation",
    dark: true,
  },
];

/* -------------------------------------------------------------------------- */
/*  HIGHLIGHT                                                                 */
/* -------------------------------------------------------------------------- */

const highlight = {
  label: "Highlight",
  title: "Afro Beat Tour of Northern States, 1971",
  source: "National Library, Lagos",
  // TODO: replace with the real National Library tour pages image
  image: images.felaInIlorin,
  imageAlt: "Afro Beat Tour of Northern States, 1971",
  imageCredit:
    "Image-Credit: New Nigerian Newspaper, Tuesday, 31 August, 1971. National Library, Lagos",
  text: "In August and September 1971, Fela Ransome-Kuti and his Africa ‘70 travelled on an extensive tour across Nigeria. The tour schedule took the band from Lagos through cities including Kwara, Zaria, Kaduna, Kano, Ibadan, Jos, Enugu, Calabar, Port Harcourt and Benin. Published in the New Nigerian, these pages document the scale of Fela’s growing national presence, introducing the band members who made up Africa ‘70 and showing the band both performing and preparing for the journey. The tour reflects an important period in Fela’s career, when Afrobeat was reaching audiences well beyond Lagos and establishing a following across different parts of the country.",
};

/* -------------------------------------------------------------------------- */
/*  TIMELINE                                                                  */
/* -------------------------------------------------------------------------- */

const timeline = [
  {
    year: "1938",
    text: "Born in Abeokuta into the Ransome-Kuti family.",
  },
  {
    year: "1958",
    text: "Travels to London to study music.",
  },
  {
    year: "1960s",
    text: "Returns to Nigeria and develops the sound that becomes Afrobeat.",
  },
  {
    year: "1970s",
    text: "Kalakuta Republic and the Shrine become the centre of his world.",
  },
  {
    year: "1977",
    text: "Kalakuta is attacked, a turning point in his confrontation with the state.",
  },
  {
    year: "1997",
    text: "Fela passes away in Lagos. His music and message live on.",
  },
];

/* -------------------------------------------------------------------------- */
/*  VISIT INFORMATION                                                         */
/* -------------------------------------------------------------------------- */

const visitInfo = [
  {
    icon: CalendarDays,
    label: "Exhibition dates",
    value: "26 October – 31 December 2026",
  },
  {
    icon: MapPin,
    label: "Venue",
    value: "Institute of Contemporary African Art and Film, Ilorin",
  },
  {
    icon: Ticket,
    label: "Admission",
    value: "Free admission",
  },
];

const goodToKnow = [
  {
    icon: Clock,
    title: "How long to allow",
    text: "Plan for about two hours to move through all Eight Section at an easy pace.",
  },
  {
    icon: Users,
    title: "Visiting in a group",
    text: "Schools, families and community groups are welcome. Get in touch before you come so we can prepare.",
  },
  {
    icon: Accessibility,
    title: "Access",
    text: "Tell us what you need before your visit and we will help make it comfortable.",
  },
];

/* -------------------------------------------------------------------------- */
/*  MOTION                                                                    */
/* -------------------------------------------------------------------------- */

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: "easeOut",
    },
  },
};

/* -------------------------------------------------------------------------- */
/*  CHAPTER VISUAL                                                            */
/* -------------------------------------------------------------------------- */

function ChapterVisual({ chapter }) {
  const [failed, setFailed] = useState(false);

  if (chapter.image && !failed) {
    return (
      <figure>
        <div className="group relative aspect-[5/4] overflow-hidden bg-neutral-300">
          <img
            src={chapter.image}
            alt={chapter.imageAlt}
            loading="lazy"
            onError={() => setFailed(true)}
            className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

          <span className="absolute bottom-5 left-5 text-xs uppercase tracking-[0.25em] text-white">
            Chapter {chapter.number}
          </span>
        </div>

        {chapter.imageCredit && (
          <figcaption
            className={`mt-3 text-xs leading-5 ${
              chapter.dark ? "text-neutral-400" : "text-neutral-500"
            }`}
          >
            {chapter.imageCredit}
          </figcaption>
        )}
      </figure>
    );
  }

  return (
    <div
      className={`relative flex aspect-[5/4] items-end overflow-hidden p-8 md:p-12 ${
        chapter.dark ? "bg-neutral-800" : "bg-[#e9e6df]"
      }`}
    >
      <span
        aria-hidden="true"
        className={`absolute -right-4 -top-16 select-none font-serif text-[15rem] leading-none opacity-[0.07] md:text-[19rem] ${
          chapter.dark ? "!text-white" : "!text-black"
        }`}
      >
        {chapter.number}
      </span>

      <div className="relative z-10">
        <span
          className={`text-xs uppercase tracking-[0.3em] ${
            chapter.dark ? "!text-[#d5ad73]" : "!text-neutral-500"
          }`}
        >
          Inside the exhibition
        </span>

        <p
          className={`mt-4 max-w-sm font-serif text-4xl leading-tight md:text-5xl ${
            chapter.dark ? "!text-white" : "!text-neutral-800"
          }`}
        >
          {chapter.title}
        </p>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  CHAPTER                                                                    */
/* -------------------------------------------------------------------------- */

function Chapter({ chapter, index }) {
  const reverse = index % 2 !== 0;
  const { dark } = chapter;

  return (
    <section
      id={`chapter-${chapter.number}`}
      className={`scroll-mt-20 px-6 md:px-12 ${
        dark ? "bg-[#151515] text-white" : "bg-[#faf9f6] text-neutral-900"
      }`}
    >
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        className="mx-auto grid max-w-7xl items-start gap-10 py-20 md:grid-cols-2 md:gap-16 md:py-28"
      >
        <div className={reverse ? "md:order-2" : ""}>
          <ChapterVisual chapter={chapter} />
        </div>

        <div className={reverse ? "md:order-1" : ""}>
          <span
            className={`text-sm tracking-[0.25em] ${
              dark ? "text-[#d5ad73]" : "text-[#a47b43]"
            }`}
          >
            CHAPTER {chapter.number}
          </span>

          <h2 className="mt-5 font-serif text-5xl leading-[1.05] tracking-tight md:text-6xl lg:text-7xl">
            {chapter.title}
          </h2>

          {chapter.subtitle && (
            <p
              className={`mt-6 font-serif text-2xl italic ${
                dark ? "text-neutral-300" : "text-neutral-500"
              }`}
            >
              {chapter.subtitle}
            </p>
          )}

          <p
            className={`mt-6 max-w-xl text-base leading-8 ${
              dark ? "text-neutral-300" : "text-neutral-600"
            }`}
          >
            {chapter.story}
          </p>

          {chapter.themes && (
            <div
              className={`mt-9 max-w-lg border-t pt-6 ${
                dark ? "border-white/15" : "border-neutral-200"
              }`}
            >
              <p
                className={`text-xs uppercase tracking-[0.25em] ${
                  dark ? "text-neutral-500" : "text-neutral-400"
                }`}
              >
                In this chapter
              </p>

              <ul className="mt-4 space-y-3">
                {chapter.themes.map((theme) => (
                  <li
                    key={theme}
                    className={`flex items-start gap-3 text-sm leading-6 ${
                      dark ? "text-neutral-300" : "text-neutral-600"
                    }`}
                  >
                    <span
                      className={`mt-2.5 h-px w-5 shrink-0 ${
                        dark ? "bg-[#d5ad73]" : "bg-[#a47b43]"
                      }`}
                    />
                    {theme}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </motion.div>

      {!dark && index !== Section.length - 1 && (
        <div className="mx-auto h-px max-w-7xl bg-neutral-200" />
      )}
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  HIGHLIGHT SECTION                                                         */
/* -------------------------------------------------------------------------- */

function Highlight() {
  const [failed, setFailed] = useState(false);

  return (
    <section className=" bg-[#f0eee8] px-6 py-20 md:px-12 md:py-28">
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="mx-auto grid max-w-7xl items-center gap-10 md:grid-cols-2 md:gap-16"
      >
        <div>
          <span className="text-xs uppercase tracking-[0.3em] text-[#a47b43]">
            {highlight.label}
          </span>

          <h2 className="mt-5 font-serif text-4xl leading-tight md:text-5xl">
            {highlight.title}
          </h2>

          <p className="mt-3 text-sm italic text-neutral-500">
            {highlight.source}
          </p>

          <p className="mt-8 text-base leading-8 text-neutral-600">
            {highlight.text}
          </p>
        </div>

        {highlight.image && !failed && (
          <figure>
            <div className="aspect-[5/4] overflow-hidden bg-neutral-300">
              <img
                src={highlight.image}
                alt={highlight.imageAlt}
                loading="lazy"
                onError={() => setFailed(true)}
                className="h-full w-full object-cover"
              />
            </div>

            {highlight.imageCredit && (
              <figcaption className="mt-3 text-xs leading-5 text-neutral-500">
                {highlight.imageCredit}
              </figcaption>
            )}
          </figure>
        )}
      </motion.div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  FELABRATION FEATURE                                                       */
/* -------------------------------------------------------------------------- */

// function FelabrationFeature() {
//   const [failed, setFailed] = useState(false);

//   return (
//     <section className="overflow-hidden bg-[#f0eee8] px-6 py-20 md:px-12 md:py-28">
//       <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-[1fr_0.9fr] md:gap-20">
//         <motion.div
//           variants={fadeUp}
//           initial="hidden"
//           whileInView="visible"
//           viewport={{ once: true, amount: 0.2 }}
//         >
//           <span className="text-xs uppercase tracking-[0.3em] text-[#a47b43]">
//             A celebration of Fela's legacy
//           </span>

//           <h2 className="mt-5 font-serif text-5xl leading-[1.05] md:text-7xl">
//             Felabration
//             <br />
//             <span className="italic text-[#a47b43]">2026.</span>
//           </h2>

//           <p className="mt-7 font-serif text-3xl italic text-neutral-600">
//             Who Are You?
//           </p>

//           <p className="mt-6 max-w-lg text-base leading-8 text-neutral-600">
//             The spirit of Fela continues to inspire music, creativity,
//             identity and cultural expression. Discover the celebration
//             surrounding his legacy through Felabration 2026.
//           </p>

//           <p className="mt-6 text-xs uppercase tracking-[0.2em] text-neutral-400">
//             Felabration 2026 · Who Are You?
//           </p>
//         </motion.div>

//         <motion.div
//           variants={fadeUp}
//           initial="hidden"
//           whileInView="visible"
//           viewport={{ once: true, amount: 0.2 }}
//           className="relative"
//         >
//           {!failed ? (
//             <img
//               src={images.felabrationFlyer}
//               alt="Felabration 2026 — Who Are You? event flyer"
//               loading="lazy"
//               onError={() => setFailed(true)}
//               className="mx-auto max-h-[680px] w-full max-w-[520px] object-contain shadow-2xl"
//             />
//           ) : (
//             <div className="flex aspect-[3/4] items-center justify-center bg-neutral-900 p-10 text-center text-white">
//               <div>
//                 <p className="text-xs uppercase tracking-[0.3em] text-[#d5ad73]">
//                   Felabration 2026
//                 </p>
//                 <p className="mt-6 font-serif text-5xl italic">
//                   Who Are You?
//                 </p>
//               </div>
//             </div>
//           )}
//         </motion.div>
//       </div>
//     </section>
//   );
// }

/* -------------------------------------------------------------------------- */
/*  IMAGE CREDITS                                                             */
/* -------------------------------------------------------------------------- */

// function ImageCredits() {
//   return (
//     <section className="bg-[#111] px-6 py-12 text-white/60 md:px-12">
//       <div className="mx-auto max-w-7xl">
//         <p className="text-xs uppercase tracking-[0.25em] text-[#d5ad73]">
//           Image acknowledgements
//         </p>

//         <p className="mt-4 max-w-3xl text-xs leading-7 text-white/50">
//           Selected archival images on this page are sourced from Wikimedia
//           Commons. Please consult each original file page for its licence
//           and attribution information. Locally supplied images and the
//           Felabration flyer should be credited according to their original
//           source and permission.
//         </p>

//         <div className="mt-6 grid gap-4 text-xs sm:grid-cols-2 lg:grid-cols-3">
//           <a
//             href="https://commons.wikimedia.org/wiki/File:A_portrait_of_Fela_Kuti.jpg"
//             target="_blank"
//             rel="noreferrer"
//             className="underline decoration-white/20 underline-offset-4 transition hover:text-white"
//           >
//             Fela portrait artwork — AndeyWiki, CC0 1.0
//           </a>

//           <a
//             href="https://commons.wikimedia.org/wiki/File:Family_Ransome_Kuti_c1940.jpg"
//             target="_blank"
//             rel="noreferrer"
//             className="underline decoration-white/20 underline-offset-4 transition hover:text-white"
//           >
//             Ransome-Kuti family photograph — public domain in Nigeria
//           </a>

//           <a
//             href="https://commons.wikimedia.org/wiki/File:Fela_New_Shrine,_Lagos.jpg"
//             target="_blank"
//             rel="noreferrer"
//             className="underline decoration-white/20 underline-offset-4 transition hover:text-white"
//           >
//             New Afrika Shrine — Kaizenify, public domain
//           </a>

//           <a
//             href="https://commons.wikimedia.org/wiki/File:Fela_New_Shrine,_Lagos_02.jpg"
//             target="_blank"
//             rel="noreferrer"
//             className="underline decoration-white/20 underline-offset-4 transition hover:text-white"
//           >
//             New Afrika Shrine photograph 2 — Kaizenify, public domain
//           </a>

//           <a
//             href="https://commons.wikimedia.org/wiki/File:Front_View_of_Fela_Shrine.jpg"
//             target="_blank"
//             rel="noreferrer"
//             className="underline decoration-white/20 underline-offset-4 transition hover:text-white"
//           >
//             Front View of Fela Shrine — Kaizenify, public domain
//           </a>
//         </div>
//       </div>
//     </section>
//   );
// }

/* -------------------------------------------------------------------------- */
/*  PAGE                                                                      */
/* -------------------------------------------------------------------------- */

export default function Exhibition() {
  return (
    <MotionConfig reducedMotion="user">
      <main className="overflow-hidden bg-[#faf9f6] text-neutral-900">
        {/* HERO */}
        <section className="relative flex min-h-[85vh] items-end overflow-hidden bg-[#111]">
          <img
            src={images.fela}
            alt="Fela Anikulapo-Kuti"
            fetchPriority="high"
            onError={(event) => {
              event.currentTarget.src = images.felaOne;
            }}
            className="absolute inset-0 h-full w-full object-cover object-center"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/55 to-black/15" />

          <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-16 pt-40 md:px-12 md:pb-24">
            <motion.div initial="hidden" animate="visible" variants={fadeUp}>
              <p className="mb-6 text-xs uppercase tracking-[0.35em] text-[#e0bd8b]">
                Fela Anikulapo-Kuti · A Retrospective
              </p>

              <h1 className="max-w-5xl font-serif text-6xl leading-[0.95] text-white md:text-8xl lg:text-[112px]">
                Inside the
                <br />
                Exhibition<span className="text-[#d5ad73]">.</span>
              </h1>

              {/* <p className="mt-8 max-w-xl text-base leading-8 text-white/75 md:text-lg">
                Eight Section. One extraordinary life. Explore the story,
                music, struggles and legacy of one of Africa's most
                influential cultural icons.
              </p> */}

              <div className="mt-10 flex flex-wrap items-center gap-4">
                <a
                  href="#Section"
                  className="group inline-flex items-center gap-4 border border-white/50 px-6 py-4 text-xs uppercase tracking-[0.2em] !text-white transition hover:border-[#d5ad73] hover:bg-[#d5ad73] hover:!text-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d5ad73]"
                >
                  <span className="!text-white group-hover:!text-black">
                    Explore the Section
                  </span>

                  <ArrowDown
                    size={16}
                    className="!text-white group-hover:!text-black"
                  />
                </a>

                <span className="text-sm text-white/60">
                  26 October – 31 December 2026 · Ilorin · Free admission
                </span>
              </div>
            </motion.div>
          </div>
        </section>

        {/* INTRODUCTION */}
        <section className="bg-[#f0eee8] px-6 py-20 md:px-12 md:py-28">
          <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-[0.8fr_1.2fr] md:gap-20">
            <div>
              <span className="text-xs uppercase tracking-[0.3em] text-[#a47b43]">
                The journey
              </span>

              <h2 className="mt-5 font-serif text-5xl leading-tight md:text-6xl">
                A life beyond the music.
              </h2>
            </div>

            <div className="space-y-6 md:pt-10">
              <p className="max-w-2xl text-lg leading-9 text-neutral-600">
                Fela's story cannot be told through music alone. It is a
                story of family, identity, creativity, courage, resistance
                and influence. Through Eight Section, this retrospective
                invites visitors to encounter the many dimensions of his
                remarkable life and the world he helped shape.
              </p>

              <p className="max-w-2xl text-base leading-8 text-neutral-500">
                The Section can be followed in order, from his earliest
                years to his lasting legacy, or explored in any order you
                like. Each one stands on its own and adds to the larger
                picture.
              </p>
            </div>
          </div>
        </section>

        {/* TIMELINE */}
        {/* <section className="bg-[#faf9f6] px-6 py-20 md:px-12 md:py-24">
          <div className="mx-auto max-w-7xl">
            <span className="text-xs uppercase tracking-[0.3em] text-[#a47b43]">
              A life in brief
            </span>

            <h2 className="mt-4 font-serif text-4xl md:text-5xl">
              Key moments.
            </h2>

            <ol className="mt-12 grid gap-x-8 gap-y-10 border-t border-neutral-300 pt-10 sm:grid-cols-2 lg:grid-cols-3">
              {timeline.map((item) => (
                <li key={item.year}>
                  <p className="font-serif text-4xl text-[#a47b43]">
                    {item.year}
                  </p>

                  <p className="mt-3 max-w-xs leading-7 text-neutral-600">
                    {item.text}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section> */}

        {/* CHAPTER INDEX */}
        <section
          id="Section"
          className="scroll-mt-20 bg-[#f0eee8] px-6 md:px-12"
        >
          <div className="mx-auto max-w-7xl py-16 md:py-20">
            <span className="text-xs uppercase tracking-[0.3em] text-[#a47b43]">
              The exhibition journey
            </span>

            <h2 className="mt-4 font-serif text-5xl md:text-7xl">
              Eight Section.
            </h2>

            <p className="mt-5 max-w-xl leading-8 text-neutral-500">
              Move through the moments, people and places that tell the
              story of Fela Anikulapo-Kuti. Select a chapter to jump
              straight to it.
            </p>

            <nav
              aria-label="Exhibition Section"
              className="mt-12 grid gap-px border border-neutral-300 bg-neutral-300 sm:grid-cols-2 lg:grid-cols-3"
            >
              {Section.map((chapter) => (
                <a
                  key={chapter.number}
                  href={`#chapter-${chapter.number}`}
                  className="group flex items-baseline justify-between gap-4 bg-[#f0eee8] p-6 transition hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#a47b43]"
                >
                  <span className="flex items-baseline gap-4">
                    <span className="text-sm tracking-[0.2em] text-[#a47b43]">
                      {chapter.number}
                    </span>

                    <span className="font-serif text-xl text-neutral-800">
                      {chapter.title}
                    </span>
                  </span>

                  <ArrowUpRight
                    size={16}
                    className="shrink-0 text-neutral-400 transition group-hover:text-[#a47b43]"
                  />
                </a>
              ))}
            </nav>
          </div>
        </section>

        {/* ALL Eight Section */}
        {Section.map((chapter, index) => (
          <Chapter key={chapter.number} chapter={chapter} index={index} />
        ))}

        {/* HIGHLIGHT */}
        <Highlight />

        {/* FELABRATION 2026 FLYER FEATURE */}
        {/* <FelabrationFeature /> */}

        {/* GOOD TO KNOW */}
        {/* <section className="bg-[#f0eee8] px-6 py-20 md:px-12 md:py-24">
          <div className="mx-auto max-w-7xl">
            <span className="text-xs uppercase tracking-[0.3em] text-[#a47b43]">
              Before you come
            </span>

            <h2 className="mt-4 font-serif text-4xl md:text-5xl">
              Good to know.
            </h2>

            <div className="mt-12 grid gap-10 md:grid-cols-3">
              {goodToKnow.map(({ icon: Icon, title, text }) => (
                <div key={title}>
                  <Icon className="mb-4 text-[#a47b43]" size={22} />

                  <h3 className="font-serif text-2xl text-neutral-800">
                    {title}
                  </h3>

                  <p className="mt-3 max-w-xs leading-7 text-neutral-600">
                    {text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section> */}

        {/* VISIT CTA */}
        {/* <section className="relative overflow-hidden bg-[#151515] px-6 py-24 text-white md:px-12 md:py-32">
          <div className="absolute -right-20 -top-24 h-96 w-96 rounded-full border border-white/10" />
          <div className="absolute -right-10 -top-14 h-72 w-72 rounded-full border border-white/10" />

          <div className="relative mx-auto max-w-7xl">
            <span className="text-xs uppercase tracking-[0.3em] text-[#d5ad73]">
              Your journey starts here
            </span>

            <h2 className="mt-6 max-w-3xl font-serif text-5xl leading-tight md:text-7xl">
              Experience the story for yourself.
            </h2>

            <p className="mt-7 max-w-xl leading-8 text-neutral-400">
              Step into the world of Fela Anikulapo-Kuti and discover the
              extraordinary life behind the music.
            </p>

            <div className="mt-12 flex flex-wrap gap-4">
              <Link
                to="/visit"
                className="inline-flex items-center gap-3 bg-[#d5ad73] px-7 py-4 text-xs uppercase tracking-[0.2em] text-black transition hover:bg-white"
              >
                Plan your visit
                <ArrowUpRight size={16} />
              </Link>

              <Link
                to="/gallery"
                className="inline-flex items-center gap-3 border border-white/30 px-7 py-4 text-xs uppercase tracking-[0.2em] text-white transition hover:border-white"
              >
                Explore the gallery
                <ArrowRight size={16} />
              </Link>
            </div>

            <div className="mt-20 grid gap-8 border-t border-white/15 pt-10 sm:grid-cols-3">
              {visitInfo.map(({ icon: Icon, label, value }) => (
                <div key={label}>
                  <Icon className="mb-4 text-[#d5ad73]" size={20} />

                  <p className="text-xs uppercase tracking-[0.2em] text-neutral-500">
                    {label}
                  </p>

                  <p className="mt-2 font-serif text-xl">{value}</p>
                </div>
              ))}
            </div>
          </div>
        </section> */}

        {/* IMAGE CREDITS */}
        {/* <ImageCredits /> */}
      </main>
    </MotionConfig>
  );
}
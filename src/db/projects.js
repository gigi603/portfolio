// Texts for each project live in src/i18n (projects.<id>)
const projects = [
  { 
    id: '4', 
    name: "Unfate",
    // Shown first on a full-width card in the project grid
    featured: true,
    sections: ['context', 'challenge', 'decisions', 'evolution', 'outcome', 'retro'],
    url_website:"",
    // Coded demo of the V2: separate Vue 3 app in apps/unfate-demo, built into public/demo/unfate.
    demo: {
      path: '/demo/unfate/',
    },
    // V1 (with the founder) next to V2 (rebuilt with Claude in Figma), shown inside the "evolution" section.
    // zoomBefore/zoomAfter: crops of the area that changed, shown instead of the full screen on phones.
    evolution: {
      pairs: [
        {
          key: 'lesson',
          before: require("@/assets/images/projects/unfate/v1-lecon.webp"),
          after: require("@/assets/images/projects/unfate/v2-lecon.webp"),
          zoomBefore: require("@/assets/images/projects/unfate/zoom-v1-lecon.webp"),
          zoomAfter: require("@/assets/images/projects/unfate/zoom-v2-lecon.webp"),
        },
        {
          key: 'quiz',
          before: require("@/assets/images/projects/unfate/v1-quiz.webp"),
          after: require("@/assets/images/projects/unfate/v2-quiz.webp"),
          zoomBefore: require("@/assets/images/projects/unfate/zoom-v1-quiz.webp"),
          zoomAfter: require("@/assets/images/projects/unfate/zoom-v2-quiz.webp"),
        },
        {
          key: 'certificate',
          before: require("@/assets/images/projects/unfate/v1-certificat.webp"),
          after: require("@/assets/images/projects/unfate/v2-certificat.webp"),
          zoomBefore: require("@/assets/images/projects/unfate/zoom-v1-certificat.webp"),
          zoomAfter: require("@/assets/images/projects/unfate/zoom-v2-certificat.webp"),
        },
      ],
      extras: [
        { key: 'system', src: require("@/assets/images/projects/unfate/v2-fondations.webp") },
      ],
    },
    img:require("@/assets/images/projects/vignette-unfate.webp"),
    imgSize: [1615, 1136],
    imgEn:require("@/assets/images/projects/vignette-unfate-en.webp"),
    images: [
      // New in the V2: the chapter mini-quiz, captured from the coded demo in both languages.
      // zoom/zoomEn: crops shown instead of the full screen on phones.
      {
        key: 'lesson',
        src: require("@/assets/images/projects/unfate/gallery/lecon.webp"),
        srcEn: require("@/assets/images/projects/unfate/gallery/lecon-en.webp"),
        zoom: require("@/assets/images/projects/unfate/gallery/zoom-lecon.webp"),
        zoomEn: require("@/assets/images/projects/unfate/gallery/zoom-lecon-en.webp"),
      },
      {
        key: 'miniQuiz',
        src: require("@/assets/images/projects/unfate/gallery/mini-quiz.webp"),
        srcEn: require("@/assets/images/projects/unfate/gallery/mini-quiz-en.webp"),
        zoom: require("@/assets/images/projects/unfate/gallery/zoom-mini-quiz.webp"),
        zoomEn: require("@/assets/images/projects/unfate/gallery/zoom-mini-quiz-en.webp"),
      },
      {
        key: 'chapterDone',
        src: require("@/assets/images/projects/unfate/gallery/chapitre-termine.webp"),
        srcEn: require("@/assets/images/projects/unfate/gallery/chapitre-termine-en.webp"),
        zoom: require("@/assets/images/projects/unfate/gallery/zoom-chapitre-termine.webp"),
        zoomEn: require("@/assets/images/projects/unfate/gallery/zoom-chapitre-termine-en.webp"),
      },
    ],
  },
  { 
    id: '1', 
    name: "SPCoach",
    sections: ['context', 'challenge', 'decisions', 'outcome', 'retro'],
    img:require("@/assets/images/projects/vignette-spcoach.webp"),
    imgSize: [1454, 909],
    url_website: "http://spcoach.fr/",
    images: [
      { key: 'intro', src:require("@/assets/images/projects/gallery/spcoach-intro.webp") },
      { key: 'pricing', src:require("@/assets/images/projects/gallery/spcoach-tarifs.jpg") },
      { key: 'confirmation', src:require("@/assets/images/projects/SPCoach/page-de-confirmation-min.png") },
    ],
  },
  { 
    id: '2', 
    name: "Melodie Yeremian",
    sections: ['context', 'challenge', 'decisions', 'outcome', 'retro'],
    img:require("@/assets/images/projects/vignette-melodieyeremian.webp"),
    imgSize: [1512, 982],
    url_website: "https://melodieyeremian.com/",
    images: [
      { key: 'services', src:require("@/assets/images/projects/gallery/melodie-prestations.jpg") },
      { key: 'pricing', src:require("@/assets/images/projects/gallery/melodie-tarifs.webp") },
      { key: 'shop', src:require("@/assets/images/projects/gallery/melodie-boutique.webp") },
    ],
  }
]

export default projects

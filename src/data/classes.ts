import type { Faq } from './site';

// One entry per class page. Each becomes its own URL so it can rank for its own Ipswich search.
export interface ClassPage {
  slug: string;            // URL path without slashes at the ends, e.g. 'kids/jiu-jitsu'
  group: 'adults' | 'kids';
  name: string;
  title: string;           // <title>
  description: string;     // meta description
  eyebrow: string;
  h1: string;
  intro: string;
  img: string;             // '' = no photo yet
  imgAlt: string;
  match: string[];         // timetable class names shown on this page
  level: string;
  wear: string;
  body: { h: string; p: string[] }[];
  expect: string[];
  faqs: Faq[];
  related: string[];       // slugs
}

export const classes: ClassPage[] = [
  {
    slug: 'bjj-ipswich', group: 'adults', name: 'Brazilian Jiu-Jitsu (Gi)',
    title: 'BJJ Ipswich | Brazilian Jiu-Jitsu Classes | Embrace The Grind',
    description: 'Brazilian Jiu-Jitsu classes in Ipswich for complete beginners to competitors, taught by 2nd degree black belt Jason Galyean. Your first class is free.',
    eyebrow: 'Adult classes · Ipswich', h1: 'Brazilian Jiu-Jitsu in Ipswich',
    intro: 'Learn Brazilian Jiu-Jitsu in Ipswich with a black belt coaching team. Gi classes four times a week, open to complete beginners. Your first class is free.',
    img: 'bjj', imgAlt: 'Adult Brazilian Jiu-Jitsu class in the Gi at ETG Ipswich',
    match: ['Brazilian Jiu-Jitsu (Gi)'], level: 'All levels, beginners welcome', wear: 'Sportswear for your first class. A gi once you decide to stay.',
    body: [
      { h: 'What is Brazilian Jiu-Jitsu?', p: [
        'Brazilian Jiu-Jitsu (BJJ) is a ground-based martial art. You learn to take someone down, control them and finish with a joint lock or choke, using leverage, angles and timing instead of size or strength. There are no punches or kicks.',
        'People call it human chess. Every round is a problem to solve under pressure, which is why it builds calm, quick thinking as much as fitness.' ] },
      { h: 'Training in the Gi', p: [
        'These classes are trained in the gi, the traditional jacket, trousers and belt. The gi gives you grips for throws, sweeps and submissions, and rewards patient, technical Brazilian Jiu-Jitsu. Your coloured belt shows your grade, from white through blue, purple and brown to black, with stripes marking progress along the way.',
        'Prefer training without the gi? See our No-Gi Grappling classes. Many members do both.' ] },
      { h: 'Who is it for?', p: [
        'Everyone. Our members range from people who had never trained before to competitors preparing for Gi and No-Gi tournaments. Men and women train together, and techniques are adapted to your pace and fitness.',
        'You will get stronger and fitter, improve your balance and body awareness, and learn self-defence that works in the real world. You will also make friends: that is the part most members mention first.' ] },
    ],
    expect: ['A warm-up that teaches Brazilian Jiu-Jitsu movement', 'A technique shown and broken down step by step', 'Drilling with a partner matched to your size and level', 'Optional live rolling once you are ready', 'A coach on hand for every question'],
    faqs: [
      { q: 'Do I need a gi for my first BJJ class?', a: 'No. Come in sportswear for your free first class. Speak to a coach before buying a gi so you get the right size and cut.' },
      { q: 'Will I have to spar on day one?', a: 'No. Beginners learn the basics first. Live rolling is optional, and you can tap to stop at any time.' },
      { q: 'How long does it take to get a blue belt?', a: 'It varies with how often you train. Stripes on your belt mark your progress so you can always see how you are getting on.' },
    ],
    related: ['no-gi-grappling-ipswich', 'mma-ipswich', 'kids/jiu-jitsu'],
  },
  {
    slug: 'no-gi-grappling-ipswich', group: 'adults', name: 'No-Gi Grappling',
    title: 'No-Gi Grappling Ipswich | Submission Grappling Classes | ETG',
    description: 'No-Gi and submission grappling classes in Ipswich, five times a week including 5:30am sessions. Beginners welcome. First class free at Embrace The Grind.',
    eyebrow: 'Adult classes · Ipswich', h1: 'No-Gi Grappling in Ipswich',
    intro: 'Fast, athletic submission grappling in shorts and a rash guard. Five classes a week in Ipswich, including early mornings before work.',
    img: 'nogi', imgAlt: 'No-Gi grappling class at ETG Ipswich',
    match: ['No-Gi Grappling'], level: 'All levels, beginners welcome', wear: 'Shorts without pockets or zips, and a rash guard or fitted t-shirt.',
    body: [
      { h: 'What is No-Gi?', p: [
        'No-Gi is Brazilian Jiu-Jitsu and wrestling without the traditional uniform. With no jacket to hold, you control your partner with body position, underhooks and head control. It is quicker and more scramble-heavy than Gi training.',
        'It is also the grappling used in MMA, so it is the natural choice if you want to compete in the cage or simply enjoy a faster pace.' ] },
      { h: 'Five classes a week', p: [
        'No-Gi is the most frequent class on our timetable. There are evening sessions on Monday, Wednesday and Friday, and 5:30am sessions on Wednesday and Friday for people who train before work.',
        'Classes are coached by Jason Galyean, Sam Clark and Dorin Amitroaie.' ] },
      { h: 'Who is it for?', p: [
        'Complete beginners, Gi players who want to round out their game, and MMA fighters sharpening their ground work. Partners are matched by size and experience, and you set your own pace.' ] },
    ],
    expect: ['Wrestling-style warm-ups and movement drills', 'Takedowns, guard passing, escapes and submissions', 'Positional sparring from set positions', 'Live rounds for those who want them'],
    faqs: [
      { q: 'Is No-Gi harder than Gi for beginners?', a: 'No. Many people find it easier to start with because there are fewer grips to learn. Try both and see which you enjoy.' },
      { q: 'What should I wear to No-Gi?', a: 'Shorts with no pockets or zips and a rash guard or fitted t-shirt. No shoes on the mats.' },
      { q: 'Are the 5:30am classes suitable for beginners?', a: 'Yes. Every No-Gi class welcomes beginners, whatever the time of day.' },
    ],
    related: ['bjj-ipswich', 'mma-ipswich', 'fitness-ipswich'],
  },
  {
    slug: 'mma-ipswich', group: 'adults', name: 'MMA and sparring',
    title: 'MMA Ipswich | Mixed Martial Arts Classes and Sparring | ETG',
    description: 'MMA classes and sparring in Ipswich, coached by former professional fighter and two-time British champion Jason Galyean. First class free at Embrace The Grind.',
    eyebrow: 'Adult classes · Ipswich', h1: 'MMA in Ipswich',
    intro: 'Mixed Martial Arts coached by a former professional fighter. Striking, clinch and ground work brought together, twice a week in Ipswich.',
    img: 'mma', imgAlt: 'MMA sparring class at ETG Ipswich',
    match: ['MMA Sparring'], level: 'Some experience needed', wear: 'Shorts and a rash guard or t-shirt, MMA gloves, shin guards and a gum shield.',
    body: [
      { h: 'What you will train', p: [
        'MMA blends boxing, kickboxing, wrestling and Brazilian Jiu-Jitsu into one sport. Our MMA sessions cover all three ranges: stand-up striking, the clinch, and fighting on the ground.',
        'Whether you want fitness, self-defence or a route to competition, the sessions are built to be useful and enjoyable at every level.' ] },
      { h: 'Coached by a former pro', p: [
        'Classes are led by ETG owner Jason Galyean, a 2nd degree Brazilian Jiu-Jitsu black belt and two-time British champion. He fought professionally from 2011 to 2015, finishing 12-7 with 7 wins by submission, on shows including Cage Warriors, UCMMA, BCMMA and Shock n Awe.',
        'You learn from someone who has done it under the lights, and who now puts that experience into coaching.' ] },
      { h: 'Is it right for me?', p: [
        'MMA sparring is open to anyone comfortable with the basics. If you are new, start with our K1, boxing, No-Gi or Brazilian Jiu-Jitsu classes and add MMA when you are ready. Most members pair MMA with at least one grappling class a week.' ] },
    ],
    expect: ['Technical sparring with control, not ego', 'Striking to takedown and takedown defence', 'Cage and wall work, ground and pound positions', 'Partners matched by size and experience'],
    faqs: [
      { q: 'Can a complete beginner join MMA sparring?', a: 'We recommend learning the basics first in K1, boxing, No-Gi or Brazilian Jiu-Jitsu. Your first class at ETG is free, so start there and a coach will tell you when to add MMA.' },
      { q: 'Do I have to fight or compete?', a: 'No. Most members train for fitness, skill and enjoyment. Competition is there if you want it.' },
      { q: 'What kit do I need for MMA?', a: 'MMA gloves, shin guards and a gum shield for sparring. Ask a coach before buying.' },
    ],
    related: ['kickboxing-ipswich', 'boxing-ipswich', 'no-gi-grappling-ipswich'],
  },
  {
    slug: 'kickboxing-ipswich', group: 'adults', name: 'K1 Kickboxing',
    title: 'Kickboxing Ipswich | K1 Kickboxing Classes | Embrace The Grind',
    description: 'K1 kickboxing classes in Ipswich on Monday and Wednesday evenings. Pad work, technique and fitness for all levels. First class free at Embrace The Grind.',
    eyebrow: 'Adult classes · Ipswich', h1: 'K1 Kickboxing in Ipswich',
    intro: 'Learn to punch, kick and knee with proper technique. K1 kickboxing twice a week in Ipswich, for beginners and experienced strikers alike.',
    img: 'k1', imgAlt: 'K1 kickboxing class at ETG Ipswich',
    match: ['K1'], level: 'All levels, beginners welcome', wear: 'Shorts and a t-shirt. Boxing gloves and shin guards once you decide to stay.',
    body: [
      { h: 'What is K1?', p: [
        'K1 is a kickboxing rule set that allows punches, kicks and knees. It is direct, athletic and one of the best ways to get fit while learning a real skill.',
        'It is also the striking base for MMA, so it fits neatly alongside our boxing, wrestling and Brazilian Jiu-Jitsu classes.' ] },
      { h: 'How the class runs', p: [
        'Sessions are built around technique and pad work with a partner, so you are learning and working hard from the first round. Contact is controlled, and beginners are never thrown into hard sparring.',
        'K1 is coached by Jason Galyean on Monday and Wednesday evenings.' ] },
      { h: 'Who is it for?', p: [
        'Anyone who wants to learn to strike, get fitter and blow off steam after work. No experience or fitness is needed to start.' ] },
    ],
    expect: ['Stance, footwork and guard', 'Punch, kick and knee combinations on pads', 'Defence, counters and conditioning', 'Light, controlled partner drills'],
    faqs: [
      { q: 'Do I need my own gloves for the first class?', a: 'No. Come in sportswear for your free first class and speak to a coach about kit afterwards.' },
      { q: 'Will I get hit?', a: 'Beginners work on pads and controlled drills. Sparring is optional and always matched to your level.' },
      { q: 'Is kickboxing good for fitness?', a: 'Yes. Pad rounds are a full-body workout and you are learning a skill at the same time.' },
    ],
    related: ['boxing-ipswich', 'mma-ipswich', 'fitness-ipswich'],
  },
  {
    slug: 'boxing-ipswich', group: 'adults', name: 'Boxing',
    title: 'Boxing Classes Ipswich | Adult Boxing for All Levels | ETG',
    description: 'Adult boxing classes in Ipswich every Tuesday at 6:30pm with coach Henry Bacon. Footwork, defence and pad work for all levels. First class free.',
    eyebrow: 'Adult classes · Ipswich', h1: 'Boxing classes in Ipswich',
    intro: 'Learn to box properly: footwork, defence and combinations with coach Henry Bacon. Every Tuesday evening in Ipswich.',
    img: '', imgAlt: '',
    match: ['Boxing'], level: 'All levels, beginners welcome', wear: 'Shorts and a t-shirt. Boxing gloves and wraps once you decide to stay.',
    body: [
      { h: 'Boxing at ETG', p: [
        'Boxing is the foundation of all striking. In this class you learn how to stand, move, throw clean punches and, just as important, not get hit.',
        'The class is coached by Henry Bacon on Tuesdays at 6:30pm, straight before our Brazilian Jiu-Jitsu class, so you can train both in one evening.' ] },
      { h: 'Who is it for?', p: [
        'Beginners who want to learn from scratch, people who want boxing fitness, and MMA and K1 members sharpening their hands. Contact is controlled and matched to your level.' ] },
    ],
    expect: ['Stance, footwork and head movement', 'Jab, cross, hook and uppercut combinations', 'Pad and bag work with a partner', 'Defence and counter-punching drills'],
    faqs: [
      { q: 'Do I need to be fit to start boxing?', a: 'No. You build fitness as you train, and you can work at your own pace.' },
      { q: 'Do I have to spar?', a: 'No. Sparring is optional and always controlled.' },
      { q: 'Is boxing included in my membership?', a: 'Yes. The adult unlimited membership covers every adult class, including boxing.' },
    ],
    related: ['kickboxing-ipswich', 'mma-ipswich', 'bjj-ipswich'],
  },
  {
    slug: 'fitness-ipswich', group: 'adults', name: 'Fight Conditioning',
    title: 'Fitness Classes Ipswich | Fight Conditioning | Embrace The Grind',
    description: 'Fight Conditioning: a 35-minute high intensity fitness class in Ipswich every Wednesday at 5:45pm. No martial arts experience needed. First class free.',
    eyebrow: 'Fitness · Ipswich', h1: 'Fight Conditioning fitness class in Ipswich',
    intro: 'Train like a fighter without having to fight. A 35-minute high intensity session that builds fitness and strength, every Wednesday in Ipswich.',
    img: 'cond', imgAlt: 'ETG members after a conditioning session in Ipswich',
    match: ['Fight Conditioning'], level: 'All levels', wear: 'Sportswear and a water bottle.',
    body: [
      { h: 'What is Fight Conditioning?', p: [
        'Fight Conditioning is the fitness work fighters use to prepare, opened up to everyone. It is 35 minutes, high intensity and over before you have time to dread it.',
        'You do not need any martial arts experience, and there is no contact.' ] },
      { h: 'Who is it for?', p: [
        'Anyone who wants to get fitter in a friendly group, members who want extra conditioning alongside their classes, and people who want to see the gym before trying a martial art.',
        'The class runs on Wednesday at 5:45pm, so you can stay on for K1 at 6:30pm or No-Gi at 7:30pm.' ] },
    ],
    expect: ['A short, sharp 35-minute session', 'Bodyweight, strength and cardio intervals', 'Exercises scaled to your level', 'A group that pulls you through the last round'],
    faqs: [
      { q: 'Do I need martial arts experience?', a: 'No. Fight Conditioning is a fitness class with no contact and no experience needed.' },
      { q: 'How long is the class?', a: '35 minutes.' },
      { q: 'I am not very fit. Can I still come?', a: 'Yes. Every exercise can be scaled, and you work at your own pace.' },
    ],
    related: ['kickboxing-ipswich', 'boxing-ipswich', 'no-gi-grappling-ipswich'],
  },
  {
    slug: 'kids/jiu-jitsu', group: 'kids', name: 'Kids Brazilian Jiu-Jitsu',
    title: 'Kids BJJ Ipswich | Children\'s Brazilian Jiu-Jitsu Classes | ETG',
    description: 'Kids Brazilian Jiu-Jitsu classes in Ipswich for ages 3 to 15, with a structured belt syllabus and DBS-checked coaches. First class free at Embrace The Grind.',
    eyebrow: 'Kids classes · Ages 3 to 15', h1: 'Kids Brazilian Jiu-Jitsu in Ipswich',
    intro: 'Brazilian Jiu-Jitsu for children aged 3 to 15. A structured belt syllabus that builds confidence, discipline and real self-defence, taught by DBS-checked coaches.',
    img: 'kidsjj', imgAlt: 'Kids Brazilian Jiu-Jitsu class at ETG Ipswich',
    match: ['Kids Brazilian Jiu-Jitsu'], level: 'Ages 3 to 15, no experience needed', wear: 'T-shirt and shorts or joggers for the first class.',
    body: [
      { h: 'Why Brazilian Jiu-Jitsu for kids?', p: [
        'Brazilian Jiu-Jitsu teaches children to stay calm, control a situation and look after themselves without throwing a punch. There is no striking, so it is one of the safest martial arts a child can learn.',
        'Parents tell us the biggest change is confidence. Children stand taller, speak up and carry the focus they build on the mat into school and home.' ] },
      { h: 'A structured belt syllabus', p: [
        'Our kids classes follow a structured syllabus, so every child knows what they are working towards. Belts and stripes give them clear goals and a real sense of achievement when they earn the next one.',
        'Classes are led by head coach Jason Galyean, a 2nd degree black belt.' ] },
      { h: 'Safe hands', p: [
        'Every ETG coach is DBS checked. Children train with others of a similar age and size, and coaches watch every pair. The mats are cleaned before every session.' ] },
    ],
    expect: ['Fun warm-up games that teach movement', 'One or two techniques, taught step by step', 'Partner drills with children of a similar size', 'Respect, listening and teamwork built into every class'],
    faqs: [
      { q: 'What age can my child start Brazilian Jiu-Jitsu?', a: 'Kids Brazilian Jiu-Jitsu runs from age 3 to 15.' },
      { q: 'Is Brazilian Jiu-Jitsu safe for children?', a: 'Yes. There is no striking, children are paired by age and size, and every coach is DBS checked.' },
      { q: 'What does it cost?', a: 'Kids unlimited membership is £50 a month and covers every kids class. Two siblings are £80. The first class is free.' },
    ],
    related: ['kids/mma', 'kids/wrestling', 'bjj-ipswich'],
  },
  {
    slug: 'kids/mma', group: 'kids', name: 'Kids MMA',
    title: 'Kids MMA Ipswich | Children\'s Mixed Martial Arts Classes | ETG',
    description: 'Kids MMA classes in Ipswich on Tuesday and Thursday at 5:30pm. Safe, fun striking and grappling with DBS-checked coaches. First class free.',
    eyebrow: 'Kids classes · Ipswich', h1: 'Kids MMA in Ipswich',
    intro: 'Safe, fun striking and grappling for children, coached by a former professional fighter. Tuesdays and Thursdays in Ipswich.',
    img: 'kidsmma', imgAlt: 'Coach Jason with the Kids MMA class at ETG Ipswich',
    match: ['Kids MMA'], level: 'Kids, no experience needed', wear: 'T-shirt and shorts or joggers for the first class.',
    body: [
      { h: 'What is Kids MMA?', p: [
        'Kids MMA introduces children to striking and grappling together, through pad work, drills and games. It grows coordination, fitness and focus, and it is a lot of fun.',
        'Contact is controlled at all times. The aim is skill and confidence, never hurting a partner.' ] },
      { h: 'Coached by Jason', p: [
        'The class is taught by ETG owner Jason Galyean, a 2nd degree Brazilian Jiu-Jitsu black belt, former professional MMA fighter and two-time British champion. Like every ETG coach, he is DBS checked.' ] },
      { h: 'Pairs well with Brazilian Jiu-Jitsu and wrestling', p: [
        'Kids unlimited membership covers Kids MMA, Kids Brazilian Jiu-Jitsu and Kids Wrestling, so children can train up to six times a week and build a complete set of skills.' ] },
    ],
    expect: ['Warm-up games and movement skills', 'Punches and kicks on pads with good technique', 'Takedowns and ground control', 'Discipline, respect and self-control throughout'],
    faqs: [
      { q: 'Is Kids MMA safe?', a: 'Yes. Contact is controlled, children are paired by age and size, and every coach is DBS checked.' },
      { q: 'Which class suits my child\'s age?', a: 'Message or call Jason on 07855 554284 and he will point you to the right class for your child.' },
      { q: 'Will MMA make my child aggressive?', a: 'No. Children learn control and respect first. Most parents see calmer, more confident kids.' },
    ],
    related: ['kids/jiu-jitsu', 'kids/wrestling', 'mma-ipswich'],
  },
  {
    slug: 'kids/wrestling', group: 'kids', name: 'Kids Wrestling',
    title: 'Kids Wrestling Ipswich | Children\'s Wrestling Classes | ETG',
    description: 'Kids wrestling classes in Ipswich on Wednesday and Friday at 5pm with coach Dennisa Macovei. Takedowns, balance and strength. First class free.',
    eyebrow: 'Kids classes · Ipswich', h1: 'Kids Wrestling in Ipswich',
    intro: 'Takedowns, balance and strength for children, coached by Dennisa Macovei. Wednesdays and Fridays in Ipswich.',
    img: 'kidswr', imgAlt: 'Kids wrestling class at ETG Ipswich',
    match: ['Kids Wrestling'], level: 'Kids, no experience needed', wear: 'T-shirt and shorts or joggers for the first class.',
    body: [
      { h: 'Why wrestling?', p: [
        'Wrestling builds balance, strength and body control faster than almost any other sport. Children learn how to take a partner down safely, stay on their feet and never give up on a position.',
        'There is no striking. Sessions are built around drills and games, so children are active the whole time.' ] },
      { h: 'Coached by Dennisa', p: [
        'Kids Wrestling is taught by Dennisa Macovei on Wednesdays and Fridays at 5pm. Like every ETG coach, she is DBS checked.' ] },
      { h: 'A base for every other sport', p: [
        'Wrestling makes children better at Brazilian Jiu-Jitsu and MMA, and the strength and coordination carry over to football, rugby and gymnastics. Kids unlimited membership covers wrestling, Brazilian Jiu-Jitsu and MMA.' ] },
    ],
    expect: ['Wrestling warm-ups, tumbling and balance games', 'Stance, grips and takedowns taught step by step', 'Drills with partners of a similar size', 'Lots of movement and plenty of encouragement'],
    faqs: [
      { q: 'Is wrestling safe for children?', a: 'Yes. Children are taught how to fall and land safely, are paired by size, and are supervised by a DBS-checked coach.' },
      { q: 'Does my child need wrestling boots?', a: 'No. A t-shirt and shorts or joggers are fine to start.' },
      { q: 'Which class suits my child\'s age?', a: 'Message or call Jason on 07855 554284 and he will point you to the right class for your child.' },
    ],
    related: ['kids/jiu-jitsu', 'kids/mma', 'no-gi-grappling-ipswich'],
  },
];

export const bySlug = (slug: string) => classes.find((c) => c.slug === slug)!;

// Shared facts for every page. Change a time, price or coach here and it updates site-wide.
export const base = import.meta.env.BASE_URL.replace(/\/$/, '');
export const url = (path: string) => `${base}${path}`;
export const img = (n: string) => `${base}/images/${n}.webp`;

export const TEAMUP = 'https://goteamup.com/p/7770129-embrace-the-grind/c';
export const BOOK = `${TEAMUP}/memberships`;
export const SCHEDULE = `${TEAMUP}/schedule`;
export const PHONE = 'tel:+447855554284';
export const PHONE_TEXT = '07855 554284';
export const EMAIL = 'embracethegrindbjj@gmail.com';
export const WHATSAPP = 'https://wa.me/447855554284?text=' + encodeURIComponent("Hi Jason, I'd like to try a class at ETG.");
export const MAPS = 'https://www.google.com/maps/search/?api=1&query=Embrace+The+Grind+11+Bailey+Close+Ipswich+IP2+0UD';
export const GOOGLE_REVIEWS = 'https://www.google.com/search?q=Embrace+The+Grind+Ipswich';
export const TIKTOK_HANDLE = 'embracethegrind.ipswich';
export const TIKTOK = `https://www.tiktok.com/@${TIKTOK_HANDLE}`;
export const INSTAGRAM = 'https://www.instagram.com/etg_the_church/';
export const FACEBOOK = 'https://www.facebook.com/PMAIpswich';
export const RATING = { score: '5.0', count: 50 };

export type Faq = { q: string; a: string };

// [time, class, coach, who]
export const week: Record<string, [string, string, string, string][]> = {
  Mon: [['5:30am','Brazilian Jiu-Jitsu (Gi)','ETG coach','Adults'],['5:00pm','Kids Brazilian Jiu-Jitsu','Jason Galyean','Kids 3 to 15'],['5:40pm','Ladies Only Fitness','Karen, Bakers Body','Women'],['6:30pm','K1','Jason Galyean','Adults'],['7:30pm','No-Gi Grappling','Jason Galyean and Sam Clark','Adults']],
  Tue: [['5:30pm','Kids MMA','Jason Galyean','Kids'],['6:30pm','Boxing','Henry Bacon','Adults'],['7:30pm','Brazilian Jiu-Jitsu (Gi)','Jason Galyean','Adults']],
  Wed: [['5:30am','No-Gi Grappling','Dorin Amitroaie','Adults'],['5:00pm','Kids Wrestling','Dennisa Macovei','Kids'],['5:45pm','Fight Conditioning','Jason Galyean','All'],['6:30pm','K1','Jason Galyean','Adults'],['7:30pm','No-Gi Grappling','Jason Galyean','Adults']],
  Thu: [['5:30pm','Kids MMA','Jason Galyean','Kids'],['6:30pm','MMA Sparring','Jason Galyean','Adults'],['7:30pm','Brazilian Jiu-Jitsu (Gi)','Jason Galyean','Adults']],
  Fri: [['5:30am','No-Gi Grappling','Sam Clark','Adults'],['5:00pm','Kids Wrestling','Dennisa Macovei','Kids'],['7:30pm','No-Gi Grappling','Dorin Amitroaie','Adults']],
  Sat: [['9:00am','MMA Sparring','Jason Galyean','Adults'],['10:00am','Brazilian Jiu-Jitsu (Gi)','Jason Galyean','Adults'],['11:00am','Kids Brazilian Jiu-Jitsu','ETG coach','Kids 3 to 15']],
};
export const dayNames: Record<string, string> = { Mon: 'Monday', Tue: 'Tuesday', Wed: 'Wednesday', Thu: 'Thursday', Fri: 'Friday', Sat: 'Saturday' };

export const timesFor = (match: string[]) =>
  Object.entries(week).flatMap(([d, rows]) =>
    rows.filter((r) => match.includes(r[1])).map((r) => ({ day: dayNames[d], time: r[0], name: r[1], coach: r[2] })));

// Which page each timetable class links to
export const classLinks: Record<string, string> = {
  'Brazilian Jiu-Jitsu (Gi)': '/bjj-ipswich/',
  'No-Gi Grappling': '/no-gi-grappling-ipswich/',
  'MMA Sparring': '/mma-ipswich/',
  'K1': '/kickboxing-ipswich/',
  'Boxing': '/boxing-ipswich/',
  'Fight Conditioning': '/fitness-ipswich/',
  'Kids Brazilian Jiu-Jitsu': '/kids/jiu-jitsu/',
  'Kids MMA': '/kids/mma/',
  'Kids Wrestling': '/kids/wrestling/',
  'Ladies Only Fitness': '/women/',
};

export const coaches = [
  { img: 'jason', pos: '30% center', name: 'Jason Galyean', role: 'Owner, head coach, 2nd degree BJJ black belt',
    teaches: 'Brazilian Jiu-Jitsu, No-Gi, MMA, K1, Fight Conditioning, Kids Brazilian Jiu-Jitsu and Kids MMA',
    bio: ['Jason founded Embrace The Grind in 2016. He is a 2nd degree Brazilian Jiu-Jitsu black belt under Lee Catling, with more than 20 years in martial arts.',
      'He is a former professional MMA fighter and two-time British champion. He went 12-7 as a pro between 2011 and 2015, with 7 of those wins by submission, fighting on Cage Warriors, UCMMA, BCMMA and Shock n Awe.',
      'Today his focus is coaching. He also founded Band Of Brothers, a men\'s mental health group that uses Brazilian Jiu-Jitsu to help men open up and ask for help.'] },
  { img: 'steve', pos: 'center 15%', name: 'Steve Wright', role: 'BJJ black belt',
    teaches: 'Brazilian Jiu-Jitsu',
    bio: ['Steve started training in 2006 and was awarded his black belt in 2018 under Lee Catling, after more than a decade on the mats. He is a skilled and experienced instructor.'] },
  { img: 'sam', pos: 'center 20%', name: 'Sam Clark', role: 'BJJ black belt',
    teaches: 'No-Gi Grappling',
    bio: ['Sam has been part of ETG since 2015 and helped build the community the gym is known for. He is now a black belt. He has trained at gyms in London too, but ETG is home.'] },
  { img: 'dorin', pos: 'center 8%', name: 'Dorin Amitroaie', role: 'No-Gi coach',
    teaches: 'No-Gi Grappling',
    bio: ['Dorin coaches No-Gi Grappling on Wednesday mornings and Friday evenings.'] },
  { img: '', pos: '', name: 'Henry Bacon', role: 'Boxing coach',
    teaches: 'Boxing',
    bio: ['Henry runs the Tuesday evening boxing class: footwork, defence, combinations and pad work for all levels.'] },
  { img: '', pos: '', name: 'Dennisa Macovei', role: 'Kids wrestling coach',
    teaches: 'Kids Wrestling',
    bio: ['Dennisa coaches Kids Wrestling on Wednesdays and Fridays, teaching takedowns, balance and body control through drills and games.'] },
  { img: '', pos: '', name: 'Karen, Bakers Body', role: 'Ladies Only Fitness instructor',
    teaches: 'Ladies Only Fitness',
    bio: ['Karen from Bakers Body leads the women-only fitness class every Monday evening. All abilities welcome.'] },
];

export const plans = [
  { name: 'Adult unlimited', badge: 'Most popular', price: '£75', per: '/month', note: 'Every adult class: Brazilian Jiu-Jitsu, grappling, MMA, striking, boxing and conditioning.', hi: true, home: true },
  { name: 'Kids unlimited', price: '£50', per: '/month', note: 'Every kids class: Brazilian Jiu-Jitsu, MMA and wrestling.', home: true },
  { name: 'Family', price: '£140', per: '/month', note: 'One adult and two children. Train together, grow together.', home: true },
  { name: 'Adult and child', price: '£100', per: '/month', note: 'One adult and one child training on the same membership.' },
  { name: 'Two siblings', price: '£80', per: '/month', note: 'Two children from the same family, every kids class.' },
  { name: 'Student', price: '£50', per: '/month', note: 'Every adult class at a student rate.' },
  { name: 'Ladies Only Fitness', price: '£30', per: '/month', note: 'Your weekly Monday 5:40pm session with Karen.', home: true },
  { name: 'Drop-in', price: '£10', per: '/session', note: 'Pay as you train. Ideal for visitors and travelling grapplers.' },
  { name: 'First session', price: 'Free', per: '', note: 'Try any class once, with no contract and no pressure.' },
];

export const reviews = [
  { q: 'Amazing gym, great community atmosphere. Coach Jason is really welcoming and patient with newcomers.', n: 'Andy Knowles' },
  { q: 'Unbelievably good place to be and to learn. Started as a complete beginner and was made to feel very welcome.', n: 'Jake Lensen' },
  { q: 'What a gym. Super welcoming, Jason and Michaela are such amazing people, would recommend to anyone!', n: 'L P' },
  { q: 'Amazing quality gym. Proper training and a coach that can pass on his wisdom to others. Proud member.', n: 'Chloe G' },
];

export const faqs: Faq[] = [
  { q: 'Do I need to be fit or have experience?', a: 'No. Most members started with no experience. Classes are adapted to your level and you build fitness as you go.' },
  { q: 'Am I too old to start?', a: 'Never. We have members of all ages, and everyone learns at their own pace.' },
  { q: 'What age can my child start?', a: 'Kids classes run from age 3 to 15, so every child trains safely with others of a similar size and level.' },
  { q: 'What should I wear to my first class?', a: 'Comfortable sportswear: shorts or leggings and a t-shirt. No shoes on the mats, and please remove jewellery.' },
  { q: 'Is it safe? I don\'t want to get hurt.', a: 'Safety comes first. Beginners learn the basics before any live training, partners are matched by size and experience, and you can tap to stop at any moment.' },
  { q: 'Is it safe for kids?', a: 'Yes. Every ETG coach is DBS checked. Kids train with others of a similar age and size, with coaches watching every pair. The focus is on control, respect and fun.' },
  { q: 'Can I just try one class before committing?', a: 'Yes. Your first session is free, with no contract and no pressure. Come along, meet the team and decide afterwards.' },
  { q: 'I\'m visiting Ipswich. Can I drop in?', a: 'Travelling grapplers are welcome. A drop-in session is £10, booked through TeamUp.' },
  { q: 'Is there a women-only option?', a: 'Yes. Ladies Only Fitness runs every Monday at 5:40pm. Women-only Brazilian Jiu-Jitsu sessions run most alternate weekends and are arranged through a WhatsApp group, so message Jason on 07855 554284 to join. Women are also welcome in every adult class.' },
];

// Extra questions shown on the full FAQ page
export const moreFaqs: Faq[] = [
  { q: 'What is Brazilian Jiu-Jitsu?', a: 'Brazilian Jiu-Jitsu (BJJ) is a grappling martial art and combat sport. You learn to take an opponent to the ground, control them from a strong position and finish with a joint lock or choke, using leverage and timing instead of strength.' },
  { q: 'What is MMA?', a: 'Mixed Martial Arts is a full-contact combat sport that blends striking, wrestling and ground fighting. At ETG it draws on boxing, kickboxing, wrestling and Brazilian Jiu-Jitsu.' },
  { q: 'What is the difference between Gi and No-Gi?', a: 'Gi classes are trained in the traditional uniform, which you can grip for throws, sweeps and submissions, with a coloured belt showing your grade. No-Gi is trained in shorts and a rash guard or t-shirt, is faster, and is the style used in MMA.' },
  { q: 'What are the belts in Brazilian Jiu-Jitsu?', a: 'Adult belts run white, blue, purple, brown and black. Each belt can carry up to four stripes that mark your progress towards the next one.' },
  { q: 'How much does it cost?', a: 'Adult unlimited membership is £75 a month and kids unlimited is £50. There are family, sibling, student and Ladies Only Fitness options, and a £10 drop-in. Your first session is free.' },
  { q: 'How do I book a class?', a: 'Book through TeamUp, our booking system. Pick the free first session, choose a class and turn up. You can also call or WhatsApp Jason on 07855 554284.' },
  { q: 'Do I need to buy kit?', a: 'Not to start. Sportswear is fine for your first classes. Speak to a coach before buying a gi, gloves or shin guards so you get the right kit.' },
  { q: 'Where are you?', a: 'ETG is at 11 Bailey Close, Hadleigh Road Industrial Estate, Ipswich, IP2 0UD.' },
];

export type Card = { img: string; name: string; tag: string; blurb: string; when: string; href: string };
export const doors: { id: string; label: string; href: string; classes: Card[] }[] = [
  { id: 'adults', label: 'Adults', href: '/adults/', classes: [
    { img: 'bjj', name: 'Brazilian Jiu-Jitsu', tag: 'All levels', blurb: 'Traditional Gi Brazilian Jiu-Jitsu. Learn to control, escape and submit using leverage, not size.', when: 'Mon 5:30am, Tue and Thu 7:30pm, Sat 10am', href: '/bjj-ipswich/' },
    { img: 'nogi', name: 'No-Gi Grappling', tag: 'All levels', blurb: 'Fast-paced grappling in shorts and a rash guard. Great for MMA and fitness.', when: 'Mon, Wed 7:30pm, Wed and Fri 5:30am, Fri 7:30pm', href: '/no-gi-grappling-ipswich/' },
    { img: 'mma', name: 'MMA and sparring', tag: 'Some experience', blurb: 'Striking, clinch and ground work together, coached by a former pro fighter.', when: 'Thu 6:30pm, Sat 9am', href: '/mma-ipswich/' },
    { img: 'k1', name: 'K1 Kickboxing', tag: 'All levels', blurb: 'Kickboxing skills, pad work and conditioning.', when: 'Mon and Wed 6:30pm', href: '/kickboxing-ipswich/' },
    { img: '', name: 'Boxing', tag: 'All levels', blurb: 'Footwork, defence, combinations and pad work with coach Henry.', when: 'Tue 6:30pm', href: '/boxing-ipswich/' },
    { img: 'cond', name: 'Fight Conditioning', tag: 'All levels', blurb: 'A 35-minute high intensity session to build fitness and strength.', when: 'Wed 5:45pm', href: '/fitness-ipswich/' },
  ]},
  { id: 'kids', label: 'Kids', href: '/kids/', classes: [
    { img: 'kidsjj', name: 'Kids Brazilian Jiu-Jitsu', tag: 'Ages 3 to 15', blurb: 'A structured belt syllabus that builds confidence, discipline and real self-defence, taught by DBS-checked coaches.', when: 'Mon 5pm, Sat 11am', href: '/kids/jiu-jitsu/' },
    { img: 'kidsmma', name: 'Kids MMA', tag: 'Kids', blurb: 'Fun, safe striking and grappling games that grow coordination and focus.', when: 'Tue and Thu 5:30pm', href: '/kids/mma/' },
    { img: 'kidswr', name: 'Kids Wrestling', tag: 'Kids', blurb: 'Takedowns, balance and strength, coached by Dennisa.', when: 'Wed and Fri 5pm', href: '/kids/wrestling/' },
  ]},
  { id: 'women', label: 'Women', href: '/women/', classes: [
    { img: '', name: 'Ladies Only Fitness', tag: 'Women, 16+', blurb: 'A friendly women-only fitness class with Karen from Bakers Body. All abilities welcome.', when: 'Mon 5:40pm', href: '/women/' },
    { img: 'women', name: 'Women-Only Brazilian Jiu-Jitsu', tag: 'Women, all levels', blurb: 'Women-only Brazilian Jiu-Jitsu sessions, arranged through our WhatsApp group. Message Jason on 07855 554284 to be added. Women are welcome in every adult class too.', when: 'Most alternate weekends', href: '/women/' },
    { img: 'cond', name: 'Fight Conditioning', tag: 'All levels', blurb: 'A 35-minute high intensity session to build fitness and strength.', when: 'Wed 5:45pm', href: '/fitness-ipswich/' },
  ]},
];

export const areas = ['Ipswich town centre', 'Chantry', 'Pinewood', 'Sproughton', 'Hadleigh', 'Capel St Mary', 'Felixstowe', 'Woodbridge', 'Stowmarket'];

export const nav = [
  { label: 'Adults', href: '/adults/' },
  { label: 'Kids', href: '/kids/' },
  { label: 'Women', href: '/women/' },
  { label: 'Timetable', href: '/timetable/' },
  { label: 'Prices', href: '/prices/' },
  { label: 'Coaches', href: '/coaches/' },
  { label: 'Shop', href: '/shop/' },
  { label: 'About', href: '/about/' },
];

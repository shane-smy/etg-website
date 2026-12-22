// ETG shop products. To update: change a price, sizes or description here, and set `img` to a file name
// in public/images (without .webp) once a real product photo is ready. `price: ''` shows "Price to be confirmed".
export interface Product { id: string; name: string; category: string; price: string; sizes: string[]; blurb: string; img: string }

export const products: Product[] = [
  { id: 'tee', name: 'ETG T-Shirt', category: 'Clothing', price: '', sizes: ['S', 'M', 'L', 'XL', 'XXL'], blurb: 'Everyday club t-shirt with the ETG gorilla logo.', img: '' },
  { id: 'hoodie', name: 'ETG Hoodie', category: 'Clothing', price: '', sizes: ['S', 'M', 'L', 'XL', 'XXL'], blurb: 'Warm club hoodie for before and after training.', img: '' },
  { id: 'gi-adult', name: 'ETG BJJ Gi (Adult)', category: 'Brazilian Jiu-Jitsu', price: '', sizes: ['A0', 'A1', 'A2', 'A3', 'A4', 'A5'], blurb: 'Club gi for Brazilian Jiu-Jitsu classes. Ask a coach if you are unsure of your size.', img: '' },
  { id: 'gi-kids', name: 'ETG BJJ Gi (Kids)', category: 'Brazilian Jiu-Jitsu', price: '', sizes: ['M0000', 'M000', 'M00', 'M0', 'M1', 'M2', 'M3', 'M4'], blurb: 'Kids gi for Kids Brazilian Jiu-Jitsu. Tell us your child\'s age and height and we will help with sizing.', img: '' },
  { id: 'belt', name: 'BJJ Belt', category: 'Brazilian Jiu-Jitsu', price: '', sizes: ['A0', 'A1', 'A2', 'A3', 'A4', 'A5'], blurb: 'Brazilian Jiu-Jitsu belt. Tell us the colour you need in the notes.', img: '' },
  { id: 'rash', name: 'ETG Rash Guard', category: 'No-Gi and MMA', price: '', sizes: ['S', 'M', 'L', 'XL', 'XXL'], blurb: 'Fitted rash guard for No-Gi Grappling and MMA.', img: '' },
  { id: 'shorts', name: 'ETG Fight Shorts', category: 'No-Gi and MMA', price: '', sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'], blurb: 'Shorts with no pockets or zips, for No-Gi, MMA and K1.', img: '' },
  { id: 'gloves-boxing', name: 'Boxing Gloves', category: 'Striking', price: '', sizes: ['10oz', '12oz', '14oz', '16oz'], blurb: 'For boxing and K1 classes. Ask a coach which weight suits you.', img: '' },
  { id: 'gloves-mma', name: 'MMA Gloves', category: 'Striking', price: '', sizes: ['S/M', 'L/XL'], blurb: 'For MMA classes and sparring.', img: '' },
  { id: 'shins', name: 'Shin Guards', category: 'Striking', price: '', sizes: ['S', 'M', 'L', 'XL'], blurb: 'For K1 and MMA sparring.', img: '' },
];

// Orders are emailed here through FormSubmit (formsubmit.co). The first order ever sent triggers a one-off
// activation email to this address; orders arrive in the inbox once someone clicks the link in it.
export const ORDER_EMAIL = 'embracethegrindbjj@gmail.com';

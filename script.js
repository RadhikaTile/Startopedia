/* ==========================================================================
   Startopedia × Creativity Cottage by Neha
   Interactive Catalogue, Personalised Gifting, Workshops & Art Classes
   (No prices — View & Enquiry Now workflow)
   ========================================================================== */

const DIY_KITS = [
  {
    id: 'kit-frames-01',
    title: 'Ceramic Jewellery Box Atelier Set',
    category: 'frames',
    categoryLabel: 'Frames & Keepsakes',
    badge: 'Bestseller',
    duration: 'Hexagon / Heart / Square / Round',
    difficulty: 'Ready to Paint',
    image: 'assets/personalised-gifts.jpg',
    desc: 'Choose from Hexagon Keepsake, Heart Treasure Box, Classic Square, or Round Trinket Box — ready-to-paint bisque ceramic.',
    includes: ['1 Hand-cast ceramic jewellery box with lid', '6 Vibrant acrylic paint pots', '2 Fine detailing brushes', 'Choice of Window Gift Box, Kraft Activity Box, or Premium Keepsake Box']
  },
  {
    id: 'kit-frames-02',
    title: 'Ornate, Bubble & Floral Frame Kit',
    category: 'frames',
    categoryLabel: 'Frames & Keepsakes',
    badge: 'Giftable',
    duration: '60–90 mins',
    difficulty: 'All Ages',
    image: 'assets/kit-frames.jpg',
    desc: 'Paint and display your memories with our Bubble Frame, Ornate Frame, Floral Frame, Musical Guitar, or Candy House keepsakes.',
    includes: ['1 Ready-to-paint ceramic photo frame stand', '6 Non-toxic acrylic colours + gold accent', '2 Brushes & gloss varnish seal', 'Paint • Create • Display studio card']
  },
  {
    id: 'kit-divine-01',
    title: 'Divine & Festive Ceramic Collection',
    category: 'divine',
    categoryLabel: 'Divine & Festive',
    badge: 'Festive Pick',
    duration: '2 hours',
    difficulty: 'All Levels',
    image: 'assets/kit-divine.jpg',
    desc: 'Intricately sculpted Ganesha, Bal Krishna, Flute Krishna, Lakshmi, Maa Durga Plaque, or Maa Durga Face — crafted for auspicious gifting.',
    includes: ['1 Detailed ceramic idol / relief plaque', 'Metallic gold + 6 festive paint pots', '2 Fine-tip brushes', 'Available in Premium Keepsake Ribbon Box']
  },
  {
    id: 'kit-divine-02',
    title: 'Krishna Matki Fod & Story Art Panel',
    category: 'divine',
    categoryLabel: 'Divine & Festive',
    badge: 'Art Panel',
    duration: '2 hours',
    difficulty: 'All Levels',
    image: 'assets/art-classes.jpg',
    desc: 'Bring Indian stories to life with our raised-relief Ceramic DIY Art Panels including Krishna Matki Fod and Cricket Champions.',
    includes: ['1 Raised-relief ceramic art panel', '8 Acrylic paint pots & palette', '2 Brushes + display easel stand', 'Kraft Activity Box packaging']
  },
  {
    id: 'kit-kids-01',
    title: 'Princess DIY Painting Collection',
    category: 'kids',
    categoryLabel: 'Characters & Princess',
    badge: 'Kids Favourite',
    duration: '90 mins',
    difficulty: 'Ages 5+',
    image: 'assets/ws-candle-quilling-jewellery.jpg',
    desc: 'Five enchanting Princess ceramic figurines (Designs 01–05) packaged in floral Window Gift Boxes — ideal for birthday return gifts.',
    includes: ['1 Sculpted Princess ceramic figurine', '6 Pastel & shimmer paint pots', '1 Fine brush & Window Gift Box', 'Customisable for birthday celebrations']
  },
  {
    id: 'kit-kids-02',
    title: 'Superhero, Wizard & Little Friends Kit',
    category: 'kids',
    categoryLabel: 'Characters & Princess',
    badge: 'Popular',
    duration: '75 mins',
    difficulty: 'Ages 5+',
    image: 'assets/ws-kids-ceramic-paint.jpg',
    desc: 'Web Hero, Power Hero, Masked Hero, Magic Student, Sorting Hat, Wizard & Owl, Doraemon, Unicorn, or Minion ceramic figures.',
    includes: ['1 Character ceramic sculpture', '6 Bright acrylic paint pots', '2 Brushes + colour mixing guide', 'Window or Kraft Activity Box']
  },
  {
    id: 'kit-nature-01',
    title: 'Under The Sea & Birds Ceramic Set',
    category: 'nature',
    categoryLabel: 'Sea, Birds & Nature',
    badge: 'Create • Colour',
    duration: '60 mins',
    difficulty: 'Beginner Friendly',
    image: 'assets/kit-sea-birds.jpg',
    desc: 'Mermaid Tail, Seahorse, Dolphin, Starfish, Spiral Seashell, Peacock, Parrot, Little Owl, and Feathered Owl ceramic figurines.',
    includes: ['1 Ceramic sea or bird sculpture', '6 Coastal & botanical paint pots', '2 Brushes & display base', 'Eco-friendly Kraft Activity Box']
  },
  {
    id: 'kit-nature-02',
    title: 'Dinosaurs, Animals & Floral Butterflies',
    category: 'nature',
    categoryLabel: 'Sea, Birds & Nature',
    badge: 'Collection',
    duration: '75 mins',
    difficulty: 'All Ages',
    image: 'assets/kit-dinos-animals.jpg',
    desc: 'Little T-Rex, Stegosaurus, Long-Neck Dino, Curious Fox, Little Lion, Cuddly Bear, Rose, Blossom, Daisy & Butterfly kits.',
    includes: ['1 Ceramic dino, animal or floral piece', '6 Acrylic paint pots + brush', 'Customisable return-gift sleeve', 'Paint • Create • Cherish card']
  },
  {
    id: 'kit-vehicles-01',
    title: 'Space, Robot & Classic Vehicles Kit',
    category: 'vehicles',
    categoryLabel: 'Space & Vehicles',
    badge: 'Explore',
    duration: '90 mins',
    difficulty: 'Ages 5+',
    image: 'assets/hero-diy-kits.jpg',
    desc: 'Astronaut, Rocket, Planet Earth, Space Robot, Star Robot, Smile Engine, Classic Train, School Bus, Sport Bike & Auto Rickshaw.',
    includes: ['1 Space or vehicle ceramic model', '6 Metallic & primary paint pots', '2 Brushes & illustrated guide', 'Kraft Activity Box']
  },
  {
    id: 'kit-vehicles-02',
    title: 'Mandala, Lippan & MDF Corporate Kit',
    category: 'vehicles',
    categoryLabel: 'Space & Vehicles',
    badge: 'Corporate Pick',
    duration: '2 hours',
    difficulty: 'All Levels',
    image: 'assets/ws-mandala-lippan.jpg',
    desc: 'Signature Creativity Cottage MDF Toy, Mandala Art, Lippan Art, String Art, or Resin Art DIY kit — built for Pan-India team gifting.',
    includes: ['Pre-marked MDF / Mandala / Lippan base', 'Mirrors, clay, or acrylic paint pots', 'Brushes & step-by-step guide', 'Custom corporate branding sleeve option']
  }
];

const PERSONALISED_GIFTS = [
  {
    id: 'gift-01',
    title: 'Monogrammed Ceramic Jewellery Box',
    tag: 'Keepsake Box',
    image: 'assets/personalised-gifts.jpg',
    recipient: ['her', 'couples', 'corporate'],
    occasion: ['anniversary', 'housewarming', 'festive'],
    desc: 'Heart Treasure or Hexagon Keepsake box with custom child name sticker, satin ribbon & paint set.',
    includes: ['Choice of Heart, Hexagon, Square or Round ceramic box', 'Custom name tag & message card', '6 Acrylic paints + 2 brushes', 'Branded Window, Kraft or Premium Keepsake Box']
  },
  {
    id: 'gift-02',
    title: 'Birthday Return Gift Window Boxes (Custom Set)',
    tag: 'Party Favourite',
    image: 'assets/hero-diy-kits.jpg',
    recipient: ['couples', 'corporate', 'her', 'him'],
    occasion: ['birthday', 'festive'],
    desc: 'Kids’ favourite Dinosaur, Unicorn, Space, or Princess ceramic kits packed with personalised birthday name tags.',
    includes: ['Customised Window Gift Boxes for your guest count', 'Child-safe paints & brushes in every box', 'Personalised birthday name sticker']
  },
  {
    id: 'gift-03',
    title: 'DIY Relief Plaque — Love You Mom / My Super Dad',
    tag: 'Family Milestone',
    image: 'assets/kit-frames.jpg',
    recipient: ['her', 'him'],
    occasion: ['birthday', 'festive'],
    desc: 'Ready-to-paint ceramic relief plaque (Love You Mom, My Super Dad, or Teacher’s Day) with gift card.',
    includes: ['1 Sculpted ceramic relief plaque with stand', '6 Acrylic paints + metallic gold', 'Personalised message card']
  },
  {
    id: 'gift-04',
    title: 'Festive Divine & Sweet Treats Hamper',
    tag: 'Festive Gifting',
    image: 'assets/kit-divine.jpg',
    recipient: ['couples', 'corporate', 'her'],
    occasion: ['festive', 'housewarming', 'anniversary'],
    desc: 'Paired Ganesha or Flute Krishna ceramic kit with Indian Sweet Treats (Laddoo, Imarti, Gujiya) & ribbon box.',
    includes: ['Divine ceramic idol + festive motif', 'Complete metallic & acrylic paint set', 'Ribbons & custom festive sleeve']
  },
  {
    id: 'gift-05',
    title: 'Little Artist’s Custom Paint & Apron Trunk',
    tag: 'Deluxe Gift',
    image: 'assets/ws-kids-ceramic-paint.jpg',
    recipient: ['couples', 'her', 'him'],
    occasion: ['birthday', 'festive'],
    desc: 'Name-printed keepsake trunk packed with 2 ceramic figurines, rainbow paints, soft brushes & kid’s apron.',
    includes: ['2 Ceramic toys of your choice', '12 Rainbow acrylic paint pots & apron', 'Custom name badge on trunk']
  },
  {
    id: 'gift-06',
    title: 'School & Corporate Family Day Activity Box',
    tag: 'Bulk & School',
    image: 'assets/ws-mandala-lippan.jpg',
    recipient: ['corporate', 'him', 'her'],
    occasion: ['festive', 'housewarming'],
    desc: 'Branded Kraft Activity Box featuring Mandala, Lippan, or Ceramic Toy DIY kit with custom logo sleeve.',
    includes: ['Custom branded packaging sleeve', 'Complete DIY craft supplies inside', 'Pan-India bulk dispatch available']
  }
];

const WORKSHOPS = [
  {
    id: 'ws-01',
    title: 'Mandala & Lippan Art Immersion',
    date: 'Weekend & Custom Dates',
    location: 'Creativity Cottage / Onsite Studio',
    seats: 6,
    image: 'assets/ws-mandala-lippan.jpg',
    desc: 'Create traditional Kutch-inspired Lippan mirror relief or meditative dot-mandala wall art with expert facilitation.',
    includes: ['Pre-marked art board & clay/mirrors', 'Step-by-step expert guidance', 'Take-home finished masterpiece']
  },
  {
    id: 'ws-02',
    title: 'Resin & Fluid Art Experience',
    date: 'Weekend & Custom Dates',
    location: 'Creativity Cottage / Virtual Hybrid',
    seats: 5,
    image: 'assets/ws-resin-fluid.jpg',
    desc: 'Pour glossy ocean resin coasters or vibrant fluid-art canvases — loved by kids, families, and corporate teams.',
    includes: ['All pigments, resin/fluid paints & tools', 'Protective aprons & gloves', 'Take-home coasters or canvas']
  },
  {
    id: 'ws-03',
    title: 'Kids’ Ceramic Toy & Terracotta Paint Party',
    date: 'Sat & Sun • Custom Party Slots',
    location: 'Creativity Cottage by Neha / Party Venue',
    seats: 4,
    image: 'assets/ws-kids-ceramic-paint.jpg',
    desc: 'Kids pick and paint their favourite Startopedia ceramic toys (Dinos, Princesses, Space, Animals) with step-by-step guidance.',
    includes: ['Choice of ceramic figurines for every child', 'Kid-safe paints, palettes & aprons', 'Gift box for taking home their creation']
  },
  {
    id: 'ws-04',
    title: 'Candle Making, Quilling & Jewellery Bar',
    date: 'Weekend & School Camps',
    location: 'Creativity Cottage / Family Days',
    seats: 7,
    image: 'assets/ws-candle-quilling-jewellery.jpg',
    desc: 'Craft scented candles, paper quilling, origami, string art, or handmade beaded jewellery in fun group sessions.',
    includes: ['Premium craft materials & beads/wax', 'Friendly instructor guidance', 'Custom party or school themes']
  }
];

const ART_CLASSES = [
  {
    id: 'cls-01',
    title: 'Little Sprouts: Ceramic & Colour Play',
    track: 'weekend',
    level: 'Ages 4–7 • Weekend Fun',
    schedule: 'Saturdays • 10:30 AM – 12:00 PM',
    instructor: 'Creativity Cottage by Neha',
    image: 'assets/ws-kids-ceramic-paint.jpg',
    desc: 'Playful brushwork, cute ceramic animals, finger-painting & origami stories designed for tiny hands!',
    includes: ['All kid-safe paints, brushes & aprons', 'Weekly ceramic or canvas project', 'Small friendly batch size']
  },
  {
    id: 'cls-02',
    title: 'Junior Creators: Canvas, Mandala & Quilling',
    track: 'mastery',
    level: 'Ages 8–11 • 4-Week Batch',
    schedule: 'Wednesdays • 4:30 PM – 6:00 PM',
    instructor: 'Creativity Cottage by Neha',
    image: 'assets/ws-mandala-lippan.jpg',
    desc: 'Four exciting weeks of dot-mandala art, bright canvas painting, paper quilling, and ceramic relief!',
    includes: ['4 Structured weekly sessions', 'All art boards, tools & paints included', 'Certificate & showcase at completion']
  },
  {
    id: 'cls-03',
    title: 'Young Masters: Lippan, Resin & Impasto',
    track: 'kids',
    level: 'Ages 11–14 • 4-Week Batch',
    schedule: 'Fridays • 5:00 PM – 6:45 PM',
    instructor: 'Startopedia Art Faculty',
    image: 'assets/art-classes.jpg',
    desc: 'Learn mirror Lippan art, palette-knife impasto painting, string art, and ceramic shading techniques.',
    includes: ['4 Guided studio masterclasses', 'Mixed-media & texture art supplies', 'Personal mentorship & portfolio pieces']
  },
  {
    id: 'cls-04',
    title: 'Sunday Paint-Your-Own-Story Club',
    track: 'weekend',
    level: 'All Ages 5–14 • Drop-In',
    schedule: 'Sundays • 11:00 AM – 1:00 PM',
    instructor: 'Creativity Cottage by Neha',
    image: 'assets/hero-diy-kits.jpg',
    desc: 'Pick any ceramic dinosaur, unicorn, princess, or space rocket and bring it to life with friends!',
    includes: ['Choice of ceramic figurine from catalogue', 'Complete paint & glitter station', 'Take-home gift box']
  }
];

/* ---------- State ---------- */
let enquiryList = JSON.parse(localStorage.getItem('startopediaEnquiryList') || '[]');
let activeKitFilter = 'all';
let activeClassFilter = 'all';
let activePackStyle = 'Window Gift Box';
let activeGiftTheme = '🎂 Birthday Keepsake';
let searchQuery = '';

/* ---------- DOM Elements ---------- */
const kitsGrid = document.getElementById('kitsGrid');
const giftResultsList = document.getElementById('giftResultsList');
const workshopsGrid = document.getElementById('workshopsGrid');
const classesGrid = document.getElementById('classesGrid');

const bagDrawer = document.getElementById('bagDrawer');
const bagBackdrop = document.getElementById('bagBackdrop');
const bagItemsEl = document.getElementById('bagItems');
const bagCountEl = document.getElementById('bagCount');
const bagSubtotalEl = document.getElementById('bagSubtotal');

const modalBackdrop = document.getElementById('modalBackdrop');
const modalBody = document.getElementById('modalBody');
const toastEl = document.getElementById('toast');

/* ---------- Helpers ---------- */
function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add('show');
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => toastEl.classList.remove('show'), 2800);
}

function saveEnquiryList() {
  localStorage.setItem('startopediaEnquiryList', JSON.stringify(enquiryList));
  renderEnquiryList();
}

function addToEnquiryList(item) {
  const key = item.note ? `${item.id}__${item.note}` : item.id;
  const existing = enquiryList.find((b) => b.key === key);
  if (existing) {
    existing.qty += 1;
  } else {
    enquiryList.push({
      key,
      id: item.id,
      title: item.title,
      note: item.note || '',
      qty: 1
    });
  }
  saveEnquiryList();
  showToast(`Added “${item.title}” to your Enquiry List`);
}

function openItemViewModal(item, typeLabel) {
  const imgHtml = item.image
    ? `<div style="border-radius:16px;overflow:hidden;border:2.5px solid var(--bg-espresso);margin-bottom:1.15rem;aspect-ratio:16/10;background:#FFF6E5;">
         <img src="${item.image}" alt="${item.title}" style="width:100%;height:100%;object-fit:cover;display:block;" />
       </div>`
    : '';

  openModal(`
    ${imgHtml}
    <p class="eyebrow">${typeLabel}</p>
    <h2 id="modalTitle" style="font-family:var(--font-serif);font-size:1.85rem;margin-bottom:0.5rem;">${item.title}</h2>
    <p style="color:var(--text-muted);font-weight:600;margin-bottom:1.15rem;">${item.desc}</p>
    ${item.includes ? `
      <strong style="display:block;font-size:0.8rem;text-transform:uppercase;letter-spacing:0.1em;margin-bottom:0.5rem;">What’s Included:</strong>
      <ul style="padding-left:1.2rem;margin-bottom:1.4rem;color:var(--text-muted);font-size:0.92rem;font-weight:600;">
        ${item.includes.map((inc) => `<li style="margin-bottom:0.35rem;">${inc}</li>`).join('')}
      </ul>
    ` : ''}
    <div style="display:flex;gap:0.75rem;flex-wrap:wrap;padding-top:1rem;border-top:2px dashed var(--border-subtle);">
      <button class="btn btn-primary" style="flex:1;" onclick="window.__openDirectEnquiry('${item.id}')">Enquiry Now</button>
      <button class="btn btn-outline" style="flex:1;" onclick="window.__addShortlistFromModal('${item.id}')">+ Add to Enquiry List</button>
    </div>
  `);
}

function openDirectEnquiryModal(itemTitle, note = '') {
  const waText = encodeURIComponent(`Hello Creativity Cottage by Neha / Startopedia!\nI would like to enquire about:\n• ${itemTitle}${note ? '\nDetails: ' + note : ''}`);
  const waUrl = `https://wa.me/919899198222?text=${waText}`;

  openModal(`
    <p class="eyebrow">ENQUIRY NOW • +91 98991 98222</p>
    <h2 id="modalTitle" style="font-family:var(--font-serif);font-size:1.85rem;margin-bottom:0.4rem;">Enquire About This Item</h2>
    <p style="color:var(--accent-purple);font-weight:800;margin-bottom:1.1rem;">${itemTitle}${note ? ` (${note})` : ''}</p>
    <form id="directEnquiryForm" style="display:flex;flex-direction:column;gap:0.85rem;">
      <input type="text" id="deName" required placeholder="Parent / Organiser Name" style="padding:0.75rem;border:2px solid var(--border-subtle);border-radius:10px;font-weight:600;" />
      <input type="tel" id="dePhone" required placeholder="Phone / WhatsApp Number" style="padding:0.75rem;border:2px solid var(--border-subtle);border-radius:10px;font-weight:600;" />
      <input type="number" id="deQty" min="1" value="1" placeholder="Quantity / Number of Kids" style="padding:0.75rem;border:2px solid var(--border-subtle);border-radius:10px;font-weight:600;" />
      <textarea id="deMsg" rows="2" placeholder="Preferred date, packaging (Window / Kraft / Keepsake), or custom notes..." style="padding:0.75rem;border:2px solid var(--border-subtle);border-radius:10px;font-weight:600;"></textarea>
      <button type="submit" class="btn btn-primary full-width">Submit Enquiry</button>
      <a href="${waUrl}" target="_blank" rel="noopener" class="btn btn-outline full-width">Enquire on WhatsApp (+91 98991 98222)</a>
    </form>
  `);

  document.getElementById('directEnquiryForm').addEventListener('submit', (ev) => {
    ev.preventDefault();
    const name = document.getElementById('deName').value.trim();
    closeModal();
    showToast(`Thank you ${name}! We received your enquiry for “${itemTitle}”.`);
  });
}

function findAnyItem(id) {
  return (
    DIY_KITS.find((x) => x.id === id) ||
    PERSONALISED_GIFTS.find((x) => x.id === id) ||
    WORKSHOPS.find((x) => x.id === id) ||
    ART_CLASSES.find((x) => x.id === id)
  );
}

/* ---------- Render Section 1: DIY Kits ---------- */
function renderKits() {
  const filtered = DIY_KITS.filter((kit) => {
    const matchesCat = activeKitFilter === 'all' || kit.category === activeKitFilter;
    const matchesSearch =
      !searchQuery ||
      kit.title.toLowerCase().includes(searchQuery) ||
      kit.desc.toLowerCase().includes(searchQuery) ||
      kit.categoryLabel.toLowerCase().includes(searchQuery);
    return matchesCat && matchesSearch;
  });

  if (!filtered.length) {
    kitsGrid.innerHTML = `<p style="grid-column:1/-1;color:var(--text-muted);font-weight:700;">No DIY kits matched “${searchQuery}”. Try clearing your search.</p>`;
    return;
  }

  kitsGrid.innerHTML = filtered
    .map(
      (kit) => `
    <article class="product-card">
      <div class="product-visual">
        <img src="${kit.image}" alt="${kit.title}" loading="lazy" />
        <span class="kit-badge">${kit.badge}</span>
        <button class="quick-view-btn" data-view-item="${kit.id}">View Details</button>
      </div>
      <div class="product-body">
        <span class="product-cat">${kit.categoryLabel} • ${kit.difficulty}</span>
        <h3>${kit.title}</h3>
        <p class="product-desc">${kit.desc}</p>
        <div class="product-footer">
          <div class="card-actions">
            <button class="view-btn" data-view-item="${kit.id}">View</button>
            <button class="add-btn" data-enquire-item="${kit.id}">Enquiry Now</button>
          </div>
        </div>
      </div>
    </article>`
    )
    .join('');
}

/* ---------- Render Section 2: Personalised Gifts ---------- */
function renderGifts() {
  const rec = document.getElementById('giftRecipient').value;
  const occ = document.getElementById('giftOccasion').value;

  const filtered = PERSONALISED_GIFTS.filter((g) => {
    const matchRec = rec === 'all' || g.recipient.includes(rec);
    const matchOcc = occ === 'all' || g.occasion.includes(occ);
    const matchSearch =
      !searchQuery ||
      g.title.toLowerCase().includes(searchQuery) ||
      g.desc.toLowerCase().includes(searchQuery);
    return matchRec && matchOcc && matchSearch;
  });

  if (!filtered.length) {
    giftResultsList.innerHTML = `<p style="color:var(--text-muted);font-size:0.9rem;font-weight:700;">No exact matches for that combination — try selecting All Occasions.</p>`;
    return;
  }

  giftResultsList.innerHTML = filtered
    .map(
      (g) => `
    <div class="gift-item-row">
      <div class="gift-item-left">
        <img src="${g.image}" alt="${g.title}" class="gift-thumb" loading="lazy" />
        <div class="gift-item-info">
          <span class="gift-tag-mini">${g.tag}</span>
          <h4>${g.title}</h4>
          <p>${g.desc}</p>
        </div>
      </div>
      <div class="gift-item-meta">
        <button class="view-btn" style="flex:0 0 auto;padding:0.5rem 0.95rem;" data-view-item="${g.id}">View</button>
        <button class="add-btn" style="flex:0 0 auto;padding:0.5rem 1.05rem;" data-enquire-gift="${g.id}">Enquiry Now</button>
      </div>
    </div>`
    )
    .join('');
}

/* ---------- Render Section 3: Creativity Cottage Workshops ---------- */
function renderWorkshops() {
  workshopsGrid.innerHTML = WORKSHOPS.map(
    (ws) => `
    <article class="session-card">
      <div class="session-visual">
        <img src="${ws.image}" alt="${ws.title}" loading="lazy" />
      </div>
      <div class="session-body">
        <div>
          <div class="session-date">${ws.date}</div>
          <h4>${ws.title}</h4>
          <p>${ws.desc}</p>
        </div>
        <div class="session-meta" style="flex-direction:column;align-items:stretch;gap:0.75rem;">
          <span class="seats-left">${ws.location} • ${ws.seats} slots open</span>
          <div class="card-actions">
            <button class="view-btn" data-view-item="${ws.id}">View</button>
            <button class="btn btn-gold" style="flex:1.4;padding:0.5rem 1rem;font-size:0.76rem;" data-enquire-item="${ws.id}">Enquiry Now</button>
          </div>
        </div>
      </div>
    </article>`
  ).join('');
}

/* ---------- Render Section 4: Art Classes ---------- */
function renderClasses() {
  const filtered = ART_CLASSES.filter((c) => {
    const matchTrack = activeClassFilter === 'all' || c.track === activeClassFilter;
    const matchSearch =
      !searchQuery ||
      c.title.toLowerCase().includes(searchQuery) ||
      c.desc.toLowerCase().includes(searchQuery);
    return matchTrack && matchSearch;
  });

  classesGrid.innerHTML = filtered
    .map(
      (c) => `
    <article class="class-card">
      <div>
        <div class="class-level">${c.level}</div>
        <h3>${c.title}</h3>
        <div class="class-meta-line">${c.schedule}<br/>${c.instructor}</div>
        <p class="class-desc">${c.desc}</p>
      </div>
      <div class="class-footer">
        <div class="card-actions">
          <button class="view-btn" data-view-item="${c.id}">View</button>
          <button class="add-btn" data-enquire-item="${c.id}">Enquiry Now</button>
        </div>
      </div>
    </article>`
    )
    .join('');
}

/* ---------- Render Enquiry List Drawer ---------- */
function renderEnquiryList() {
  const totalQty = enquiryList.reduce((sum, item) => sum + item.qty, 0);
  bagCountEl.textContent = totalQty;
  bagSubtotalEl.textContent = `${totalQty} ${totalQty === 1 ? 'item' : 'items'}`;

  if (!enquiryList.length) {
    bagItemsEl.innerHTML = `<p style="color:var(--text-muted);text-align:center;margin-top:2.5rem;font-weight:700;">Your Enquiry List is empty. Click “View” or “Enquiry Now” on any DIY Kit, Gift, Workshop, or Art Class!</p>`;
    return;
  }

  bagItemsEl.innerHTML = enquiryList
    .map(
      (item, idx) => `
    <div class="bag-item">
      <div>
        <h4>${item.title}</h4>
        ${item.note ? `<p class="bag-item-note">${item.note}</p>` : ''}
        <div class="qty-controls">
          <button aria-label="Decrease quantity" data-qty-dec="${idx}">−</button>
          <span>Qty: ${item.qty}</span>
          <button aria-label="Increase quantity" data-qty-inc="${idx}">+</button>
        </div>
      </div>
      <div style="text-align:right;">
        <button class="text-btn" style="font-size:0.72rem;margin-top:0.3rem;" data-remove-item="${idx}">Remove</button>
      </div>
    </div>`
    )
    .join('');
}

/* ---------- Drawer & Modal Controls ---------- */
function openDrawer() {
  bagDrawer.classList.add('open');
  bagBackdrop.classList.add('open');
  bagDrawer.setAttribute('aria-hidden', 'false');
}

function closeDrawer() {
  bagDrawer.classList.remove('open');
  bagBackdrop.classList.remove('open');
  bagDrawer.setAttribute('aria-hidden', 'true');
}

function openModal(html) {
  modalBody.innerHTML = html;
  modalBackdrop.classList.add('open');
  modalBackdrop.setAttribute('aria-hidden', 'false');
}

function closeModal() {
  modalBackdrop.classList.remove('open');
  modalBackdrop.setAttribute('aria-hidden', 'true');
}

/* ---------- Event Listeners ---------- */
document.getElementById('openBagBtn').addEventListener('click', openDrawer);
document.getElementById('footerOpenBag').addEventListener('click', (e) => {
  e.preventDefault();
  openDrawer();
});
document.getElementById('closeBagBtn').addEventListener('click', closeDrawer);
bagBackdrop.addEventListener('click', closeDrawer);

document.getElementById('closeModalBtn').addEventListener('click', closeModal);
modalBackdrop.addEventListener('click', (e) => {
  if (e.target === modalBackdrop) closeModal();
});

// Mobile Nav
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileNav = document.getElementById('mobileNav');
mobileMenuBtn.addEventListener('click', () => {
  const isOpen = mobileNav.classList.toggle('open');
  mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
});
document.querySelectorAll('.mobile-nav-link').forEach((link) => {
  link.addEventListener('click', () => mobileNav.classList.remove('open'));
});

// Search Drawer
const searchDrawer = document.getElementById('searchDrawer');
const globalSearchInput = document.getElementById('globalSearchInput');
const searchCountBadge = document.getElementById('searchCountBadge');
document.getElementById('searchToggleBtn').addEventListener('click', () => {
  searchDrawer.classList.toggle('open');
  if (searchDrawer.classList.contains('open')) globalSearchInput.focus();
});
document.getElementById('closeSearchBtn').addEventListener('click', () => {
  searchDrawer.classList.remove('open');
  searchQuery = '';
  globalSearchInput.value = '';
  searchCountBadge.textContent = '';
  renderKits();
  renderGifts();
  renderClasses();
});
globalSearchInput.addEventListener('input', (e) => {
  searchQuery = e.target.value.trim().toLowerCase();
  renderKits();
  renderGifts();
  renderClasses();
  if (!searchQuery) {
    searchCountBadge.textContent = '';
    return;
  }
  const totalMatches =
    kitsGrid.querySelectorAll('.product-card').length +
    giftResultsList.querySelectorAll('.gift-item-row').length +
    classesGrid.querySelectorAll('.class-card').length;
  searchCountBadge.textContent = `${totalMatches} ${totalMatches === 1 ? 'match' : 'matches'} found`;
});

// Close Modals / Drawers / Search on Escape key
document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape') return;
  if (modalBackdrop.classList.contains('open')) closeModal();
  if (bagDrawer.classList.contains('open')) closeDrawer();
  if (searchDrawer.classList.contains('open')) searchDrawer.classList.remove('open');
});

// Kit Filter Tabs
document.querySelectorAll('[data-kit-filter]').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('[data-kit-filter]').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    activeKitFilter = btn.dataset.kitFilter;
    renderKits();
  });
});

// Art Class Filter Tabs
document.querySelectorAll('[data-class-filter]').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('[data-class-filter]').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    activeClassFilter = btn.dataset.classFilter;
    renderClasses();
  });
});

// Gift Finder Filters & Live Name Tag Preview
['giftRecipient', 'giftOccasion'].forEach((id) => {
  document.getElementById(id).addEventListener('change', renderGifts);
});

const monogramInput = document.getElementById('monogramInput');
const giftNoteInput = document.getElementById('giftNoteInput');
const previewMonogramText = document.getElementById('previewMonogramText');
const previewNoteText = document.getElementById('previewNoteText');
const previewSealStyle = document.getElementById('previewSealStyle');
const previewThemeChip = document.getElementById('previewThemeChip');

document.querySelectorAll('[data-gift-theme]').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('[data-gift-theme]').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    activeGiftTheme = btn.dataset.giftTheme;
    previewThemeChip.textContent = activeGiftTheme;
  });
});

monogramInput.addEventListener('input', () => {
  previewMonogramText.textContent = monogramInput.value.trim() || 'AARAV';
});
giftNoteInput.addEventListener('input', () => {
  const val = giftNoteInput.value.trim();
  previewNoteText.textContent = val ? `“${val}”` : '“Happy Birthday! Paint, Create & Have Fun!”';
});

document.querySelectorAll('[data-pack-style]').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('[data-pack-style]').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    activePackStyle = btn.dataset.packStyle;
    previewSealStyle.textContent = activePackStyle;
  });
});

document.querySelectorAll('[data-ws-topic]').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('[data-ws-topic]').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    const topic = btn.dataset.wsTopic;
    const notesEl = document.getElementById('inqNotes');
    notesEl.value = `Interested in a ${topic} workshop for our group!`;
    notesEl.focus();
    showToast(`Selected “${topic}” — complete the inquiry form to book!`);
  });
});

// Delegated Clicks for View, Enquiry Now, and Enquiry List
document.addEventListener('click', (e) => {
  const viewId = e.target.dataset.viewItem;
  if (viewId) {
    const item = findAnyItem(viewId);
    if (!item) return;
    const label = item.categoryLabel || item.level || item.date || 'Personalised Keepsake';
    openItemViewModal(item, label);
    return;
  }

  const enquireId = e.target.dataset.enquireItem;
  if (enquireId) {
    const item = findAnyItem(enquireId);
    if (item) {
      openDirectEnquiryModal(item.title, item.date || item.schedule || item.categoryLabel || '');
    }
    return;
  }

  const enquireGiftId = e.target.dataset.enquireGift;
  if (enquireGiftId) {
    const gift = PERSONALISED_GIFTS.find((g) => g.id === enquireGiftId);
    if (gift) {
      const mono = monogramInput.value.trim() || 'AARAV';
      const note = giftNoteInput.value.trim();
      openDirectEnquiryModal(
        gift.title,
        `Theme: ${activeGiftTheme} | Name: ${mono} | Box: ${activePackStyle}${note ? ' | Message: ' + note : ''}`
      );
    }
    return;
  }

  if (e.target.dataset.qtyInc !== undefined) {
    enquiryList[Number(e.target.dataset.qtyInc)].qty += 1;
    saveEnquiryList();
  } else if (e.target.dataset.qtyDec !== undefined) {
    const idx = Number(e.target.dataset.qtyDec);
    if (enquiryList[idx].qty > 1) enquiryList[idx].qty -= 1;
    else enquiryList.splice(idx, 1);
    saveEnquiryList();
  } else if (e.target.dataset.removeItem !== undefined) {
    enquiryList.splice(Number(e.target.dataset.removeItem), 1);
    saveEnquiryList();
  }
});

window.__openDirectEnquiry = (itemId) => {
  const item = findAnyItem(itemId);
  if (item) {
    openDirectEnquiryModal(item.title, item.date || item.schedule || item.categoryLabel || '');
  }
};

window.__addShortlistFromModal = (itemId) => {
  const item = findAnyItem(itemId);
  if (item) {
    addToEnquiryList({
      id: item.id,
      title: item.title,
      note: item.date || item.schedule || item.categoryLabel || `Box: ${activePackStyle}`
    });
    closeModal();
    openDrawer();
  }
};

// Enquiry List Drawer Submit + WhatsApp Integration (+91 98991 98222)
document.getElementById('checkoutBtn').addEventListener('click', () => {
  if (!enquiryList.length) {
    showToast('Your Enquiry List is empty — click View or Enquiry Now on any item!');
    return;
  }
  const summaryLines = enquiryList.map((i) => `• ${i.title} (Qty: ${i.qty})${i.note ? ' [' + i.note + ']' : ''}`).join('\n');
  const waText = encodeURIComponent(`Hello Creativity Cottage by Neha / Startopedia!\nI'd like to enquire about:\n${summaryLines}`);
  const waUrl = `https://wa.me/919899198222?text=${waText}`;

  closeDrawer();
  openModal(`
    <p class="eyebrow">STARTOPEDIA × CREATIVITY COTTAGE ENQUIRY</p>
    <h2 id="modalTitle" style="font-family:var(--font-serif);font-size:1.9rem;margin-bottom:0.6rem;">Send Your Enquiry</h2>
    <p style="color:var(--text-muted);font-weight:600;margin-bottom:1.25rem;">You have <strong>${enquiryList.reduce((s, i) => s + i.qty, 0)} shortlisted items</strong>. Submit below or message us directly on WhatsApp at <strong>+91 98991 98222</strong>.</p>
    <form id="checkoutConfirmForm" style="display:flex;flex-direction:column;gap:0.9rem;">
      <input type="text" required placeholder="Parent / Organiser Full Name" style="padding:0.75rem;border:2px solid var(--border-subtle);border-radius:10px;font-weight:600;" />
      <input type="tel" required placeholder="Phone / WhatsApp Number" style="padding:0.75rem;border:2px solid var(--border-subtle);border-radius:10px;font-weight:600;" />
      <input type="text" required placeholder="City / Event Date (Pan-India Delivery)" style="padding:0.75rem;border:2px solid var(--border-subtle);border-radius:10px;font-weight:600;" />
      <button type="submit" class="btn btn-primary full-width">Submit Enquiry Now</button>
      <a href="${waUrl}" target="_blank" rel="noopener" class="btn btn-outline full-width">Enquire via WhatsApp (+91 98991 98222)</a>
    </form>
  `);

  document.getElementById('checkoutConfirmForm').addEventListener('submit', (ev) => {
    ev.preventDefault();
    enquiryList = [];
    saveEnquiryList();
    closeModal();
    showToast('Thank you! Your Startopedia × Creativity Cottage enquiry has been sent.');
  });
});

// Private & Corporate Workshop Inquiry Form
document.getElementById('workshopInquiryForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('inqName').value.trim();
  const guests = document.getElementById('inqGuests').value;
  const type = document.getElementById('inqType').value;
  document.getElementById('inquiryStatus').textContent =
    `Thank you, ${name}! Neha’s Creativity Cottage team will send your ${type} proposal for ${guests} guests within 24 hours (or call +91 98991 98222).`;
  e.target.reset();
});

// Newsletter Form
document.getElementById('newsletterForm').addEventListener('submit', (e) => {
  e.preventDefault();
  document.getElementById('newsletterStatus').textContent = 'Welcome to Startopedia × Creativity Cottage! Enjoy early access to kids’ workshops & DIY kits.';
  e.target.reset();
});

/* ---------- Scroll Reveal Observer (Kitsters-style lively entrance) ---------- */
function setupScrollReveal() {
  const targets = document.querySelectorAll(
    '.pillar-card, .section-header, .product-card, .gift-concierge-grid, .session-card, .class-card, .story-grid, .testimonial-card, .workshop-pills-wrap'
  );

  targets.forEach((el, idx) => {
    el.classList.add('reveal');
    el.style.transitionDelay = `${(idx % 4) * 70}ms`;
  });

  if (!('IntersectionObserver' in window)) {
    targets.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
  );

  targets.forEach((el) => observer.observe(el));
}

/* ---------- Active Nav Scroll-Spy ---------- */
function setupScrollSpy() {
  const navLinks = Array.from(document.querySelectorAll('.nav-links a'));
  const sections = navLinks
    .map((a) => document.querySelector(a.getAttribute('href')))
    .filter(Boolean);

  if (!('IntersectionObserver' in window) || !sections.length) return;

  const spy = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = '#' + entry.target.id;
          navLinks.forEach((link) => {
            link.classList.toggle('active', link.getAttribute('href') === id);
          });
        }
      });
    },
    { threshold: 0.25, rootMargin: '-80px 0px -45% 0px' }
  );

  sections.forEach((sec) => spy.observe(sec));
}

/* ---------- Initial Render ---------- */
renderKits();
renderGifts();
renderWorkshops();
renderClasses();
renderEnquiryList();
setupScrollReveal();
setupScrollSpy();

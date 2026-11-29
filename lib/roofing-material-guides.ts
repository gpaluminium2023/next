import type { BlogPost } from "@/lib/blog-posts";

const aluzinc = {
  slug: "aluzinc-roofing-quote",
  articleSlug: "aluzinc-long-span-roofing-sheets-coils-flashing",
  name: "Aluzinc long-span roofing",
  title: "How to order Aluzinc sheets, coils and flashing from God’s Promise Group",
  answer: "For formed sheets, send the gauge, colour and a cut list showing how many sheets you need at each length. For coil, give the weight in kilograms. For flashing, send the dimensions or a sketch.",
  sourceDate: "19 November 2026",
  unit: "per linear metre",
  rates: [
    ["0.24 mm", "₦4,700"], ["0.25 mm", "₦4,800"],
    ["0.28 mm", "₦5,200"], ["0.30 mm", "₦5,550"],
  ],
  note: "The same list quotes coil at ₦1,850 per kilogram. Flashing is priced on enquiry. Ask for the effective cover width when estimating roof area.",
  enquiry: "I need Aluzinc [sheets / coil / flashing]. My gauge and colour are __. My cut list or coil weight is __. Please confirm today's rate and delivery to __.",
  guideSlug: "aluzinc-roofing-sheet-metre-vs-coil-kilogram",
  guideLabel: "How to compare Aluzinc sheet and coil quotes",
  videoId: "aluzinc-long-span-sheet-handling",
  videoLabel: "Watch the workshop handle a long-span sheet",
};

const fiberglass = {
  slug: "transparent-fiberglass-sheet-quote",
  articleSlug: "transparent-roofing-sheets-skylights-nigeria",
  name: "Transparent fiberglass roofing sheets",
  title: "Ordering transparent fiberglass roofing sheets from God’s Promise Group",
  answer: "GPA quotes transparent fiberglass roofing by the square metre. Send the adjoining roof profile, panel length, quantity and delivery town. Include a photo of the sheet edge if you are matching an existing roof.",
  sourceDate: "19 November 2026",
  unit: "per square metre",
  rates: [
    ["1 mm", "₦15,500"], ["2 mm", "₦19,800"],
    ["2 mm double layer", "₦25,200"], ["3 mm", "₦31,500"],
  ],
  note: "The list distinguishes the standard 2 mm panel from the 2 mm double-layer option. Tell the team which one appears on your installer’s materials list.",
  enquiry: "I need transparent fiberglass roofing for __. My profile is __, my thickness is __ and I need __ panels of __ metres. Please confirm current availability and delivery to __.",
  guideSlug: "warehouse-skylight-roof-sheet-quote",
  guideLabel: "What to measure for a warehouse skylight quote",
  videoId: "transparent-fiberglass-roofing-profile",
  videoLabel: "Watch the close-up of the sheet profile",
};

export const materialGuides = [aluzinc, fiberglass];

export const materialBuyingPosts: BlogPost[] = [
  {
    slug: "box-profile-gutter-quote-checklist",
    title: "Which gutter and downpipe fittings should go on a materials enquiry?",
    excerpt: "Use GPA’s PVC box-profile fittings chart to identify where a gutter ends, turns or connects to a downpipe.",
    date: "2026-11-28",
    body: [],
    bodyHtml: `<p>If you are asking for a “water connector”, start with a photo showing where the part goes. The piece joining two lengths of gutter does a different job from the outlet that takes water into a downpipe. GPA’s <a href="/articles/water-connector-gutter-accessories-nigeria">PVC gutter and downpipe chart</a> shows both parts.</p>
<h2>Mark the route on a sketch</h2><p>Use the installer’s dimensions to mark each straight gutter run, corner, end and proposed outlet. For example, a straight run along one wall with an outlet near the end needs a different set of fittings from one that turns around a corner before it reaches the outlet.</p>
<h2>Show how the downpipe reaches the ground</h2><p>List the number of downpipes and their lengths. Include any change in direction shown on the installer’s plan. When replacing one part, send the profile and dimensions of the existing system so the team can check whether the fitting matches.</p>
<h2>Ask for an itemised quote</h2><p>Send the sketch, photos, quantities and delivery town. Ask for straight sections, fittings and transport as separate lines. <a href="/contact">Send the gutter enquiry to GPA</a>.</p>`,
  },
  {
    slug: aluzinc.guideSlug,
    title: "Why are Aluzinc roofing sheets priced by the metre and coils by the kilogram?",
    excerpt: "Read a cut list, compare coverage and see which unit belongs on each line of an Aluzinc roofing quote.",
    date: "2026-11-28",
    imageSrc: "/videos/aluzinc-long-span-sheet-handling.jpg",
    imageAlt: "A long profiled sheet beside a worker in the workshop",
    body: [],
    videoIds: [aluzinc.videoId],
    bodyHtml: `<p>A formed Aluzinc sheet has a profile and can be cut to length. GPA’s sheet quote uses linear metres. A coil is supplied by weight, so its quote uses kilograms. To compare two offers, start by checking what form of material each supplier has priced.</p>
<h2>Turn a cut list into an order</h2><p>Suppose your installer lists six sheets at four metres each. That is 24 linear metres. Multiply 24 by the quoted sheet rate for the gauge you selected. To work out the area those sheets cover, ask for their effective cover width after overlap. Length alone cannot give the covered area.</p>
<h2>Compare what will reach your site</h2><p>A coil rate per kilogram applies to the weight ordered. If you need finished sheets, ask who will form and cut the coil and what those services cost. Ask for flashing and transport as separate lines. Compare the final amounts for the same finished order.</p>
<p><a href="/resources/aluzinc-roofing-quote">See the Aluzinc gauge table and send your cut list</a>. For sheet profiles, coil and flashing, see <a href="/articles/aluzinc-long-span-roofing-sheets-coils-flashing">GPA’s product overview</a>.</p>`,
  },
  {
    slug: fiberglass.guideSlug,
    title: "What should I measure for a warehouse skylight quote?",
    excerpt: "Use the existing roof profile, daylight locations and panel dimensions to prepare a transparent fiberglass sheet enquiry.",
    date: "2026-11-28",
    imageSrc: "/images/fiberglass-warehouse-daylight.webp",
    imageAlt: "Daylight coming through translucent panels in a warehouse roof",
    body: [],
    videoIds: [fiberglass.videoId],
    bodyHtml: `<p>If the aim is to bring daylight into a warehouse, start with the parts of the building you want to light. A whole-floor measurement usually includes areas that will keep their existing roof covering.</p>
<h2>Identify the adjoining sheet</h2><p>Ask your installer for a profile name or a clear photograph of a spare sheet edge. That view shows the spacing and shape of the ribs. A photograph of the building interior can show the intended daylight locations, while the profile view helps the supplier identify a match.</p>
<h2>Price the planned panels</h2><p>Ask your installer to list each planned panel length and quantity, then confirm the cover width with the supplier. GPA’s fiberglass list uses square metres. The list includes two different 2 mm options, so specify whether the order calls for the double-layer panel.</p>
<h2>Send the delivery details</h2><p>Include the town and state, the requested lengths and your installer’s material specification. Ask the team to confirm profile compatibility, availability, the charge per square metre and the delivered total in writing.</p>
<p><a href="/resources/transparent-fiberglass-sheet-quote">See the fiberglass price list and request a quote</a>.</p>`,
  },
];

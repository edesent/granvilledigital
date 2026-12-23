export type LocalServiceArea = {
  slug: string;
  name: string;
  eyebrow: string;
  hero: string;
  introduction: string;
  localValue: string;
  bestFor: readonly string[];
  customerMoments: readonly string[];
  goals: readonly string[];
  image: string;
  imageAlt: string;
  faqs: readonly { question: string; answer: string }[];
};

export const localServiceAreas: readonly LocalServiceArea[] = [
  {
    slug: "oxford-nc",
    name: "Oxford",
    eyebrow: "Granville County's business center",
    hero: "Put your Oxford business in front of people already shopping local.",
    introduction:
      "Oxford brings together downtown shops, restaurants, professional offices, appointment-based businesses, and the customers who use them every day. Granville Digital Network helps an Oxford business show up inside that local routine with a clear 15-second message and a simple next step.",
    localValue:
      "Instead of buying broad reach outside the county, an Oxford campaign can focus on customer-facing places where local attention already exists. Start with one primary screen, then add more Granville Digital Network locations when the campaign needs wider county reach.",
    bestFor: ["Restaurants and cafes", "Retail and specialty shops", "Professional services", "Health, beauty, and wellness", "Events and community organizations", "Home and automotive services"],
    customerMoments: ["Coffee and lunch stops", "Waiting-room time", "Shopping trips", "Appointments and service visits"],
    goals: ["Introduce a new business or service", "Promote a seasonal offer or event", "Send customers to a menu, form, or booking page", "Build name recognition across Oxford"],
    image: "/images/business-scenes/dd12a3aa-ab93-493f-b9d5-81f1ab269839.png",
    imageAlt: "A customer viewing a Granville Digital Network advertisement inside a coffee shop",
    faqs: [
      { question: "How much does local digital advertising in Oxford cost?", answer: "The standard campaign is $134 per month and includes one primary advertising location, a 15-second digital advertisement, daily rotation during business hours, and managed scheduling. Additional locations are $50 each, subject to availability." },
      { question: "Can my Oxford campaign reach other Granville County communities?", answer: "Yes. You can begin with one primary location and add available network locations in communities such as Creedmoor, Butner, Stem, and Stovall." },
      { question: "Do I need a QR code to advertise?", answer: "No. Your ad can feature your business name, phone number, website, event details or services. QR codes are optional." },
    ],
  },
  {
    slug: "creedmoor-nc",
    name: "Creedmoor",
    eyebrow: "Local visibility for a growing community",
    hero: "Help Creedmoor customers notice your business before the next decision.",
    introduction:
      "Creedmoor businesses compete for attention across dining, retail, home services, professional work, and everyday errands. Granville Digital Network places a concise local message inside customer-facing businesses, giving people a useful reason to discover what is nearby.",
    localValue:
      "A Creedmoor campaign is designed around proximity and action. The screen earns the glance, the message explains the value, and your chosen contact details or message help customers learn more.",
    bestFor: ["Restaurants and takeout", "Home-service companies", "Retail businesses", "Real estate and professional services", "Fitness and wellness", "Local events and launches"],
    customerMoments: ["Dining and takeout visits", "Retail browsing", "Fitness and wellness appointments", "Service-lobby wait time"],
    goals: ["Generate quote requests", "Promote an opening or limited-time offer", "Increase visits to a local storefront", "Connect an offline ad to an online action"],
    image: "/images/business-scenes/01-local-advertiser.png",
    imageAlt: "A local business owner planning a digital advertising campaign",
    faqs: [
      { question: "What is included in a Creedmoor advertising campaign?", answer: "The $134 monthly campaign includes 30 days of advertising, one primary location, a 15-second ad, daily rotation during business hours, and professionally managed scheduling with no long-term commitment." },
      { question: "Can I advertise at more than one location?", answer: "Yes. Additional available Granville Digital Network locations can be added for $50 per location during the campaign period." },
      { question: "Do I need a website before I advertise?", answer: "No. You can advertise using your phone number, business name, address or other relevant information. If you need a stronger destination, a professionally managed website is available as an optional $49 monthly campaign add-on." },
    ],
  },
  {
    slug: "butner-nc",
    name: "Butner",
    eyebrow: "Advertising built around everyday stops",
    hero: "Reach Butner customers in the places where they already pause.",
    introduction:
      "Butner's local businesses serve people moving through workdays, appointments, meals, errands, and neighborhood routines. A Granville Digital Network campaign uses customer-facing screens to make a business visible during those natural pauses.",
    localValue:
      "The goal is not to interrupt people with a complicated pitch. It is to present one clear reason to care, then make the next step easy with clear contact or event information. Granville Digital Network manages the scheduling so the advertiser can stay focused on the business.",
    bestFor: ["Food and beverage businesses", "Medical and professional offices", "Personal care and wellness", "Automotive and repair services", "Community programs", "Business-to-business services"],
    customerMoments: ["Before and after work", "Appointments and waiting rooms", "Lunch and dinner stops", "Routine service visits"],
    goals: ["Stay visible throughout the month", "Promote a service customers may need later", "Drive calls, scans, and form submissions", "Build recognition beyond social media"],
    image: "/images/business-scenes/02-host-venue.png",
    imageAlt: "A Granville Digital Network screen inside a local customer-facing business",
    faqs: [
      { question: "How often will my ad appear in Butner?", answer: "The standard campaign includes daily advertisement rotation during the participating location's business hours for the 30-day campaign period." },
      { question: "Who manages the screen schedule?", answer: "Granville Digital Network professionally manages content scheduling and placement. The advertiser provides the campaign goal and destination, and the network handles the rotation." },
      { question: "Can a Butner business also host a screen?", answer: "Yes. Customer-facing businesses can submit a separate host-partner inquiry so Granville Digital Network can evaluate the space, visibility, and fit." },
    ],
  },
  {
    slug: "stem-nc",
    name: "Stem",
    eyebrow: "Small-town reach with a clear next step",
    hero: "Turn local word of mouth into measurable discovery in Stem.",
    introduction:
      "Stem businesses often grow through reputation, repeat customers, and referrals. Local digital advertising adds another layer to that trust by helping a nearby customer see the right message at the right time and act on it immediately.",
    localValue:
      "A focused Stem campaign can introduce a service, reinforce a familiar business name, or promote a timely offer without requiring a large media buy. The included QR code connects the screen to a destination where interested customers can call, book, register, or request information.",
    bestFor: ["Home and property services", "Automotive businesses", "Local retail", "Family and community events", "Trades and contractors", "New and growing businesses"],
    customerMoments: ["Service appointments", "Neighborhood errands", "Community activities", "Repeat weekly visits"],
    goals: ["Support referrals with stronger visibility", "Explain a specialized local service", "Promote an event or seasonal need", "Give customers a direct way to respond"],
    image: "/images/business-scenes/03-qr-engagement.png",
    imageAlt: "A customer scanning a QR code from a local digital advertisement",
    faqs: [
      { question: "Is digital screen advertising useful for a small Stem business?", answer: "It can be especially useful when the campaign has one clear message and one clear action. The standard plan is month-to-month, so a business can test a focused offer without a long-term commitment." },
      { question: "What can I promote?", answer: "Businesses can promote an ongoing service, seasonal offer, event, opening, menu, appointment opportunity, or another legitimate local call to action." },
      { question: "Can I change my campaign later?", answer: "Granville Digital Network manages the content schedule, making it possible to plan future campaigns and expand to additional available locations as the network grows." },
    ],
  },
  {
    slug: "stovall-nc",
    name: "Stovall",
    eyebrow: "Keep local attention connected locally",
    hero: "Give Stovall customers another way to discover nearby businesses.",
    introduction:
      "Stovall businesses and organizations serve a close-knit local audience that values useful recommendations and familiar names. Granville Digital Network helps carry those local messages into everyday customer-facing spaces across the county.",
    localValue:
      "The campaign begins with a simple idea: show a useful message where Granville County customers already spend time. A Stovall advertiser can start at one primary location and add available screens to extend the campaign into other communities without losing its local focus.",
    bestFor: ["Independent businesses", "Agricultural and rural services", "Community organizations", "Home-service providers", "Local events", "Retail and food businesses"],
    customerMoments: ["Everyday errands", "Customer waiting time", "Community gatherings", "Trips into nearby business centers"],
    goals: ["Reach beyond existing customers", "Promote a countywide service", "Make a local event easier to find", "Turn recognition into a scan or inquiry"],
    image: "/images/business-scenes/04-community-network.png",
    imageAlt: "Granville County businesses connected through a local digital advertising network",
    faqs: [
      { question: "Can a Stovall campaign appear elsewhere in Granville County?", answer: "Yes. The standard campaign starts with one primary advertising location, and additional available locations can be added for $50 each." },
      { question: "Is there a long-term advertising contract?", answer: "No. The standard package is a 30-day campaign with no long-term commitment." },
      { question: "How do customers respond to the ad?", answer: "Each campaign can include a dedicated QR code that sends customers to the most useful next step, such as a website, offer, registration page, menu, or inquiry form." },
    ],
  },
] as const;

export function getLocalServiceArea(slug: string) {
  return localServiceAreas.find((area) => area.slug === slug);
}

export function getLocalServicePath(name: string) {
  const area = localServiceAreas.find((item) => item.name === name);
  return area ? `/local-advertising/${area.slug}` : "/local-advertising";
}

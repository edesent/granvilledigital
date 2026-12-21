export const ADVERTISE_FORM_URL =
  "https://form.jotform.com/advertise-with-us-placeholder"; // TODO: replace with Aleik's real advertiser Jotform URL.

export const HOST_FORM_URL =
  "https://form.jotform.com/host-partner-placeholder"; // TODO: replace with Aleik's real host-partner Jotform URL.

export type SampleLocation = {
  name: string;
  category: string;
  area: "Oxford" | "Butner" | "Creedmoor" | "Stem" | "Stovall";
  moment: string;
};

// Illustrative venue types only. These are not confirmed Granville Digital Network hosts.
export const sampleLocations: SampleLocation[] = [
  { name: "Downtown Coffee Counter", category: "Cafe", area: "Oxford", moment: "Morning stops & lunch breaks" },
  { name: "Neighborhood Barber Studio", category: "Personal Care", area: "Oxford", moment: "High-attention wait time" },
  { name: "Community Fitness Club", category: "Fitness", area: "Butner", moment: "Repeat weekly visits" },
  { name: "Family Restaurant", category: "Dining", area: "Creedmoor", moment: "Dine-in discovery" },
  { name: "Local Auto Service Lobby", category: "Automotive", area: "Stem", moment: "Longer customer dwell time" },
  { name: "Independent Market", category: "Retail", area: "Stovall", moment: "Everyday neighborhood traffic" },
  { name: "Beauty & Wellness Lounge", category: "Wellness", area: "Butner", moment: "Appointment-based visits" },
  { name: "Main Street Specialty Shop", category: "Retail", area: "Creedmoor", moment: "Intentional local shoppers" },
];

export const samplePackages = [
  {
    name: "Neighborhood",
    price: "$149",
    cadence: "sample monthly price",
    description: "Start showing up in the places closest to your customers.",
    features: ["Up to 3 sample host locations", "One QR-enabled ad creative", "Monthly scan summary"],
  },
  {
    name: "Countywide",
    price: "$299",
    cadence: "sample monthly price",
    description: "Build recognition across multiple Granville County communities.",
    features: ["Up to 8 sample host locations", "Two rotating ad creatives", "Creative setup support", "Monthly scan summary"],
    featured: true,
  },
  {
    name: "Spotlight",
    price: "Custom",
    cadence: "sample package",
    description: "Plan a focused campaign around a launch, event, or seasonal offer.",
    features: ["Custom location mix", "Campaign creative support", "Flexible campaign window", "QR engagement summary"],
  },
] as const;

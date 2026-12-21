// Set NEXT_PUBLIC_ADVERTISE_FORM_URL to the Jotform application URL when it is supplied.
// The existing Granville intake remains the safe fallback so the CTA is never broken.
export const ADVERTISE_FORM_URL = process.env.NEXT_PUBLIC_ADVERTISE_FORM_URL || "/apply?type=advertiser";

export const HOST_FORM_URL = "/apply?type=host";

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

export const advertisingPricing = {
  baseCampaign: {
    name: "Standard Advertising Campaign",
    price: 134,
    cadence: "month",
    description: "A complete 30-day local advertising campaign at one primary Granville Digital Network location.",
    features: [
      "30-day advertising campaign",
      "One primary advertising location",
      "15-second digital advertisement",
      "Daily rotation during business hours",
      "Professionally managed content scheduling",
      "No long-term commitment",
    ],
  },
  additionalLocation: {
    name: "Additional Advertising Location",
    price: 50,
    unit: "location",
    description: "Expand your exposure to more GDN locations during the same campaign period.",
    features: [
      "5 to 10 scheduled advertising days",
      "Subject to location availability",
      "Add as many locations as your campaign needs",
    ],
  },
  websiteServices: {
    name: "Professional Website Services",
    price: 49,
    cadence: "month",
    description: "An optional website add-on for Granville Digital advertising customers.",
    features: [
      "Professional website design",
      "Mobile-friendly website",
      "Ongoing management under agreed service terms",
    ],
  },
} as const;

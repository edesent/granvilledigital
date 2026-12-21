import type { MetadataRoute } from "next";
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Granville Digital Network",
    short_name: "Granville Digital",
    description: "Local screens. Local discovery. A more connected Granville County.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#0d173b",
  };
}

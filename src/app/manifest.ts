import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "SWEEPER Detail clean",
    short_name: "SWEEPER",
    description: "Професійний клінінг у Києві та Київській області",
    start_url: "/",
    display: "standalone",
    background_color: "#081d2d",
    theme_color: "#081d2d",
    icons: [{ src: "/brand/logo.svg", sizes: "any", type: "image/svg+xml" }],
  };
}

import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Legacy / misspelled paths from the 2022 original (component names such as
  // Guranty, Vedio1-5 and "Buissnes" were sometimes linked/bookmarked) now
  // redirect to the modern section anchors.
  async redirects() {
    const legacy: Array<[string, string]> = [
      ["/guranty", "/#guarantee"],
      ["/Guranty", "/#guarantee"],
      ["/guarantee", "/#guarantee"],
      ["/vedio1", "/#features"],
      ["/vedio2", "/#features"],
      ["/vedio3", "/#features"],
      ["/vedio4", "/#features"],
      ["/vedio5", "/#features"],
      ["/video1", "/#features"],
      ["/buissnes", "/#pricing"],
      ["/business", "/#pricing"],
      ["/pricingsection", "/#pricing"],
      ["/pricing", "/#pricing"],
      ["/hosting", "/#pricing"],
      ["/domain", "/#domain"],
      ["/domains", "/#domain"],
      ["/herosection", "/#top"],
      ["/redesign", "/"],
    ];
    return legacy.map(([source, destination]) => ({
      source,
      destination,
      permanent: true,
    }));
  },
};

export default nextConfig;

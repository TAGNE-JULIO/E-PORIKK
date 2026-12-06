/** Photo du tissu — déposer dans `public/` : ndop-tissu.jpg, .png ou .webp */
export const NDOP_FABRIC_CANDIDATES = ["/ndop-tissu.jpg", "/ndop-tissu.png", "/ndop-tissu.webp"] as const;

export const NDOP_FABRIC_SRC = NDOP_FABRIC_CANDIDATES[0];

/** Uniquement si l’image est informative ; le décor utilise alt="" */
export const NDOP_FABRIC_ALT = "Motifs traditionnels indigo et crème";

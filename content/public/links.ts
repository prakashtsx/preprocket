export type PublicLink = {
  label: string;
  destination: string;
  kind: "internal" | "contact" | "social";
  verified: boolean;
};

function internal(label: string, destination: string): PublicLink {
  return { label, destination, kind: "internal", verified: true };
}

export const home = internal("Home", "/");
export const features = internal("Features", "/#features");
export const explore = internal("Explore", "/explore");
export const about = internal("About", "/about");
export const faq = internal("FAQ", "/#faq");
export const contact = internal("Contact", "/contact");
export const policies = [
  internal("Privacy Policy", "/privacy"),
  internal("Terms of Service", "/terms"),
];
export const navigation = [features, explore, about];

// Keep unverified addresses out of the public navigation.
const channels: PublicLink[] = [];
export const publicChannels = channels.filter((link) => link.verified);

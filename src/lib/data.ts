import IconBrandDiscord from "@tabler/icons-svelte-runes/icons/brand-discord"
import IconBrandFacebook from "@tabler/icons-svelte-runes/icons/brand-facebook"
import IconBrandGithub from "@tabler/icons-svelte-runes/icons/brand-github"
import IconBrandInstagram from "@tabler/icons-svelte-runes/icons/brand-instagram"
import IconBrandItch from "@tabler/icons-svelte-runes/icons/brand-itch"
import IconBrandTwitter from "@tabler/icons-svelte-runes/icons/brand-twitter"
import IconBrandYoutube from "@tabler/icons-svelte-runes/icons/brand-youtube"
import IconBrandLinkedin from "@tabler/icons-svelte-runes/icons/brand-linkedin"
import type { Icon } from "@tabler/icons-svelte-runes";
import config from "../../config.json";

const iconMap: Record<string, Icon> = {
  youtube: IconBrandYoutube,
  facebook: IconBrandFacebook,
  instagram: IconBrandInstagram,
  discord: IconBrandDiscord,
  github: IconBrandGithub,
  linkedin: IconBrandLinkedin,
  twitter: IconBrandTwitter,
  itch: IconBrandItch
};

const title: string = config.title;
const imageUrl: string = config.imageUrl;
const name: string = config.name;
const about: string = config.about;
const links: { name: string; icon: Icon; url: string }[] = config.links.map(i => ({ name: i.name, icon: iconMap[i.icon], url: i.url }));

if (!title || !name || !about || !links) throw new Error("Invalid configuration! Please ensure config.json is correct.");

export {
  title,
  imageUrl,
  name,
  about,
  links
}

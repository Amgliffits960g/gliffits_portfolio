import { Mail, Phone, MessageCircle, MapPin } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "../components/icons/BrandIcons";

export const socials = [
  { id: "github", icon: GithubIcon, label: "GitHub", href: "https://github.com/Amgliffits960g" },
  { id: "linkedin", icon: LinkedinIcon, label: "LinkedIn", href: "https://linkedin.com/in/amponsah-gliffits-960g" },
  { id: "whatsapp", icon: MessageCircle, label: "WhatsApp", href: "https://wa.me/233599888073" },
];

export const contactInfo = [
  { id: "email", icon: Mail, label: "Email", value: "amponsahgliffits16@gmail.com", href: "mailto:amponsahgliffits16@gmail.com" },
  { id: "phone", icon: Phone, label: "Phone", value: "+233 599 888 073", href: "tel:+233599888073" },
  { id: "location", icon: MapPin, label: "Location", value: "Kumasi, Ghana", href: null },
];

export const github = {
  username: "Amgliffits960g",
  profileUrl: "https://github.com/Amgliffits960g",
  stats: [
    { label: "Public Repos", value: "20+" },
    { label: "Contributions (past year)", value: "600+" },
    { label: "Stars Earned", value: "—" },
  ],
};

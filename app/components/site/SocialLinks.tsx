import { Github, Instagram, Linkedin, Twitter, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

type Social = { label: string; href: string; Icon: LucideIcon };

export const socials: Social[] = [
  { label: "GitHub", href: "https://github.com/Expressoouu", Icon: Github },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/siddhant1556/", Icon: Linkedin },
  { label: "X (Twitter)", href: "https://x.com/SarkarSonnig", Icon: Twitter },
  { label: "Instagram", href: "https://www.instagram.com/sarkar.nofucks/", Icon: Instagram },
];

export default function SocialLinks({ className }: { className?: string }) {
  return (
    <ul className={cn("flex items-center gap-3 list-none m-0 p-0", className)}>
      {socials.map(({ label, href, Icon }) => (
        <li key={label}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            title={label}
            className="glass-outline flex h-11 w-11 items-center justify-center rounded-lg text-jazz-fg transition-colors hover:text-jazz-accent"
          >
            <Icon className="h-5 w-5" aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  );
}

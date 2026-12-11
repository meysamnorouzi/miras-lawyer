import {
  ArrowLeft,
  ArrowUpLeft,
  BookOpen,
  Briefcase,
  Building2,
  Calendar,
  ChartLine,
  Check,
  ChevronDown,
  ChevronLeft,
  CircleCheck,
  Clock,
  Coins,
  FileBadge,
  FileWarning,
  Gavel,
  Gem,
  Globe,
  GraduationCap,
  Handshake,
  Headset,
  Hourglass,
  House,
  KeyRound,
  Layers,
  Lock,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Percent,
  Phone,
  Plane,
  Play,
  Quote,
  ReceiptText,
  Route,
  Scale,
  ScrollText,
  Send,
  Shield,
  ShieldCheck,
  Sparkles,
  Star,
  Target,
  TreeDeciduous,
  Users,
  X,
  type LucideIcon,
} from "lucide-react";

const icons = {
  tree: TreeDeciduous,
  certificate: FileBadge,
  layers: Layers,
  gavel: Gavel,
  receipt: ReceiptText,
  building: Building2,
  scroll: ScrollText,
  shield: ShieldCheck,
  "shield-plain": Shield,
  hourglass: Hourglass,
  scale: Scale,
  gem: Gem,
  target: Target,
  route: Route,
  lock: Lock,
  home: House,
  key: KeyRound,
  coins: Coins,
  plane: Plane,
  percent: Percent,
  "file-warning": FileWarning,
  handshake: Handshake,
  users: Users,
  chart: ChartLine,
  globe: Globe,
  phone: Phone,
  mail: Mail,
  pin: MapPin,
  clock: Clock,
  arrow: ArrowLeft,
  "arrow-up": ArrowUpLeft,
  check: Check,
  "check-circle": CircleCheck,
  play: Play,
  menu: Menu,
  close: X,
  "chevron-down": ChevronDown,
  chevron: ChevronLeft,
  quote: Quote,
  star: Star,
  calendar: Calendar,
  sparkles: Sparkles,
  chat: MessageCircle,
  send: Send,
  briefcase: Briefcase,
  graduation: GraduationCap,
  headset: Headset,
  book: BookOpen,
} satisfies Record<string, LucideIcon>;

export type IconKey = keyof typeof icons | "whatsapp" | "telegram" | "instagram" | "linkedin";

export function Icon({ name, className, strokeWidth = 1.7 }: { name: IconKey | string; className?: string; strokeWidth?: number }) {
  if (name in brand) {
    const path = brand[name as keyof typeof brand];
    return (
      <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
        <path d={path} />
      </svg>
    );
  }
  const Cmp = icons[name as keyof typeof icons] ?? Sparkles;
  return <Cmp className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
}

const brand = {
  whatsapp:
    "M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .1-1.3c0-.1-.2-.2-.5-.3Z",
  telegram:
    "M21.9 4.3 18.7 19.4c-.2 1.1-.9 1.3-1.8.8l-4.9-3.6-2.4 2.3c-.3.3-.5.5-1 .5l.4-5 9-8.2c.4-.4-.1-.6-.6-.2L6.3 13 1.5 11.5c-1-.3-1.1-1 .2-1.5l18.8-7.2c.9-.3 1.7.2 1.4 1.5Z",
  instagram:
    "M12 7.3a4.7 4.7 0 1 0 0 9.4 4.7 4.7 0 0 0 0-9.4Zm0 7.8a3.1 3.1 0 1 1 0-6.2 3.1 3.1 0 0 1 0 6.2ZM17 6a1.1 1.1 0 1 0 0 2.2A1.1 1.1 0 0 0 17 6Zm4.4 1.1a5.4 5.4 0 0 0-1.5-3.8 5.4 5.4 0 0 0-3.8-1.5C14.6 1.7 9.4 1.7 8 1.8a5.4 5.4 0 0 0-3.8 1.5 5.4 5.4 0 0 0-1.5 3.8C2.6 8.6 2.6 15.4 2.7 17a5.4 5.4 0 0 0 1.5 3.8A5.4 5.4 0 0 0 8 22.2c1.5.1 6.6.1 8.1 0a5.4 5.4 0 0 0 3.8-1.5 5.4 5.4 0 0 0 1.5-3.8c.1-1.5.1-8.3 0-9.8Zm-2 11.5a3.2 3.2 0 0 1-1.8 1.8c-1.3.5-4.3.4-5.6.4s-4.4.1-5.6-.4a3.2 3.2 0 0 1-1.8-1.8c-.5-1.3-.4-4.3-.4-5.6s-.1-4.4.4-5.6a3.2 3.2 0 0 1 1.8-1.8c1.3-.5 4.3-.4 5.6-.4s4.4-.1 5.6.4a3.2 3.2 0 0 1 1.8 1.8c.5 1.3.4 4.3.4 5.6s.1 4.4-.4 5.6Z",
  linkedin:
    "M20.4 20.5h-3.6v-5.6c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9v5.7H9.4V9h3.4v1.6c.5-.9 1.6-1.8 3.4-1.8 3.6 0 4.3 2.4 4.3 5.5v6.2ZM5.3 7.4a2.1 2.1 0 1 1 0-4.2 2.1 2.1 0 0 1 0 4.2Zm1.8 13.1H3.6V9h3.5v11.5ZM22.2 0H1.8C.8 0 0 .8 0 1.7v20.6c0 .9.8 1.7 1.8 1.7h20.4c1 0 1.8-.8 1.8-1.7V1.7C24 .8 23.2 0 22.2 0Z",
};

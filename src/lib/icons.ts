import {
  AlertTriangle, Building2, Compass, Factory, FileText, GraduationCap, HardHat, Landmark,
  Presentation, ShieldCheck, Sprout, Store, Users, Wrench,
  type LucideIcon,
} from "lucide-react";

export const icones = {
  alert: AlertTriangle,
  building: Building2,
  compass: Compass,
  factory: Factory,
  filetext: FileText,
  graduation: GraduationCap,
  hardhat: HardHat,
  landmark: Landmark,
  presentation: Presentation,
  shield: ShieldCheck,
  sprout: Sprout,
  store: Store,
  users: Users,
  wrench: Wrench,
} satisfies Record<string, LucideIcon>;

export type IconeNome = keyof typeof icones;

import { TbBrandVscode } from "react-icons/tb";
import {
  SiFlutter, SiDart, SiReact, SiNextdotjs,
  SiLaravel, SiMysql, SiSupabase, SiGit, SiAndroidstudio
} from "react-icons/si";

export const GITHUB_USERNAME = process.env.NEXT_PUBLIC_GITHUB_USERNAME || "NauvalFaiz";

export const techLogos = [
  { node: <SiFlutter />, title: "Flutter", href: "https://flutter.dev" },
  { node: <SiDart />, title: "Dart", href: "https://dart.dev" },
  { node: <SiReact />, title: "React", href: "https://react.dev" },
  { node: <SiNextdotjs />, title: "Next.js", href: "https://nextjs.org" },
  { node: <SiLaravel />, title: "Laravel", href: "https://laravel.com" },
  { node: <SiMysql />, title: "MySQL", href: "https://www.mysql.com" },
  { node: <SiSupabase />, title: "Supabase", href: "https://supabase.com" },
  { node: <SiAndroidstudio />, title: "Android Studio", href: "https://developer.android.com" },
  { node: <SiGit />, title: "Git", href: "https://git-scm.com" },
  { node: <TbBrandVscode />, title: "VS Code", href: "https://code.visualstudio.com" },
];
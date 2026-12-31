import type { ComponentType } from "react";
import { SiMotionDev, SiTanstackQuery } from "@/components/icons/icons";
// Import icons by name only. `import *` puts the whole icon library in the page.
import {
  SiApache,
  SiApacheHex,
  SiBootstrap,
  SiBootstrapHex,
  SiCss3,
  SiCss3Hex,
  SiDocker,
  SiDockerHex,
  SiExpress,
  SiExpressHex,
  SiGit,
  SiGitHex,
  SiGithub,
  SiGithubHex,
  SiHtml5,
  SiHtml5Hex,
  SiJavascript,
  SiJavascriptHex,
  SiNextdotjs,
  SiNextdotjsHex,
  SiNginx,
  SiNginxHex,
  SiNodedotjs,
  SiNodedotjsHex,
  SiPm2,
  SiPm2Hex,
  SiReact,
  SiReactHex,
  SiSass,
  SiSassHex,
  SiShadcnui,
  SiShadcnuiHex,
  SiTailwindcss,
  SiTailwindcssHex,
  SiTypescript,
  SiTypescriptHex,
  SiUbuntu,
  SiUbuntuHex,
} from "@icons-pack/react-simple-icons";

const brandIcons = {
  SiApache: [SiApache, SiApacheHex],
  SiBootstrap: [SiBootstrap, SiBootstrapHex],
  SiCss3: [SiCss3, SiCss3Hex],
  SiDocker: [SiDocker, SiDockerHex],
  SiExpress: [SiExpress, SiExpressHex],
  SiGit: [SiGit, SiGitHex],
  SiGithub: [SiGithub, SiGithubHex],
  SiHtml5: [SiHtml5, SiHtml5Hex],
  SiJavascript: [SiJavascript, SiJavascriptHex],
  SiNextdotjs: [SiNextdotjs, SiNextdotjsHex],
  SiNginx: [SiNginx, SiNginxHex],
  SiNodedotjs: [SiNodedotjs, SiNodedotjsHex],
  SiPm2: [SiPm2, SiPm2Hex],
  SiReact: [SiReact, SiReactHex],
  SiSass: [SiSass, SiSassHex],
  SiShadcnui: [SiShadcnui, SiShadcnuiHex],
  SiTailwindcss: [SiTailwindcss, SiTailwindcssHex],
  SiTypescript: [SiTypescript, SiTypescriptHex],
  SiUbuntu: [SiUbuntu, SiUbuntuHex],
} satisfies Record<string, [ComponentType<{ style?: React.CSSProperties }>, string]>;

const customIcons = { SiMotionDev, SiTanstackQuery };

export type IconName = keyof typeof brandIcons | keyof typeof customIcons;

interface SILoaderProps {
  iconName: IconName;
  color?: string;
}

const SILoader = ({ iconName, color = "" }: SILoaderProps) => {
  if (iconName in customIcons) {
    const CustomIcon = customIcons[iconName as keyof typeof customIcons];
    return <CustomIcon color={color} />;
  }

  const [BrandIcon, hex] = brandIcons[iconName as keyof typeof brandIcons];
  return <BrandIcon {...(color === "default" ? { style: { color: hex } } : {})} />;
};

export default SILoader;

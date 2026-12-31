import { IconDefinition, IconProp } from "@fortawesome/fontawesome-svg-core";
import type { MouseEventHandler, ReactNode, RefObject } from "react";

export interface INavMenuItem {
  id: string;
  title: string;
  path: string;
  section: string;
  submenu?: INavMenuItem[];
}

export interface INavItem {
  name: string;
  link: string;
  icon: string;
}

// export interface IEducationItem {
//   degree: string;
//   institute: string;
//   startDate: string;
//   endDate?: string;
//   location: string;
//   cgpa: number;
// }

export interface IExperienceItem {
  company: string;
  position: string;
  startDate: string;
  endDate?: string;
  isCurrentJob?: boolean;
  description: string | string[];
  location?: string;
  companyLogo?: string;
  companyLink?: string;
}

export enum RepoType {
  Public,
  Private,
}

export enum ProjectType {
  Personal,
  JobWork,
  Freelance,
}

export interface IProjectItem {
  id: string;
  title: string;
  description: string;
  icon: string;
  repoType: RepoType;
  projectType?: ProjectType;
  githubUrl?: string;
  url?: string;
  tags?: string[];
  screenshots?: string[];
  about?: string;
}

export interface IClientProjectChallenge {
  title: string;
  problem: string;
  contribution: string;
}

/** Work delivered for an employer's client. Kept apart from IProjectItem because
 * there is no repository, and a public link only exists with written permission. */
export interface IClientProject {
  slug: string;
  title: string;
  client: string;
  employer: string;
  role: string;
  engagement: string;
  summary: string;
  overview: string;
  responsibilities: string[];
  challenges: IClientProjectChallenge[];
  tags: string[];
  /** Leave unset until the client has agreed in writing to be identified. */
  publicUrl?: string;
}

export type IServiceItem = {
  id: number | string;
  title: string;
  icon?: IconDefinition;
  shortDescription: string;
  description: string;
  icons: string[];
};

export interface ISkillListItem {
  title: string;
  items: ISkillItem[];
}

export enum SkillLevel {
  Expert,
  Intermediate,
  Beginner,
}

export interface ISkillItem {
  title: string;
  level?: SkillLevel;
  icon?: string;
}

export interface ISocialLinkItem {
  url: string;
  icon: string;
  iconImage?: string;
  text: string;
  name?: string;
}

export interface MenuItemProps {
  items: INavMenuItem;
  depthLevel: number;
  mobileNav: boolean;
  handleCloseMobileMenu: () => void;
  current?: string;
}

export interface DropdownMenuProps
  extends Omit<MenuItemProps, "items" | "current"> {
  submenus: INavMenuItem[];
  dropdown: boolean;
}

export interface ButtonComponentProps {
  label: string;
  onClick: MouseEventHandler<HTMLButtonElement>;
  classNames?: string;
  name?: string;
}

export interface CoreComponentsProps {
  children: ReactNode;
  classNames?: string;
  onClick?: MouseEventHandler<HTMLDivElement>;
  id?: string;
  elementRef?: RefObject<HTMLDivElement | null>;
  /** Set true to keep overflow visible — required for any descendant using `position: sticky`,
   * since an `overflow-hidden` ancestor breaks sticky positioning against the real viewport. */
  allowOverflow?: boolean;
}

export interface ViewportProps {
  root?: null | undefined;
  rootMargin?: string | undefined;
  threshold?: number | undefined;
}

export interface ShootingStarProps {
  vw: number;
  vh: number;
}

export interface TimelineEntry {
  
  degree: string;
  educations: IEducationItem[]
}

export interface IEducationItem {
  institute: string;
  startDate: string;
  endDate?: string;
  location: string;
  // cgpa?: string;
  // percentage?: string;
}


export interface BulletedTextProps {
  children: ReactNode;
  classNames?: string;
  iconSize?: string | number;
  bulletColor?: string;
}

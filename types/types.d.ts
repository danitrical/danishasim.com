
import { PROJECT_CATEGORIES, PROJECT_LINK_TYPE } from "@/constants/PROJECTS";

export type ProjectItem = {
    image: string,
    title: string,
    desc?: string,
    featured?: boolean,
    categories: PROJECT_CATEGORIES[],
    link: {link: string, text: PROJECT_LINK_TYPE}[]
    bullets: string[],
}

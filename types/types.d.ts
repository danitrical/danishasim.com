

export type ProjectItem = {
    image: string,
    title: string,
    desc?: string,
    link: {link: string, text: PROJECT_LINK_TYPE}[]
    bullets: string[],
}
export enum TestimonialType {
  PROFESSIONAL = "PROFESSIONAL",
  COURSE = "COURSE",
}

export const LOWEST_TESTIMONIAL_PRIORITY = Number.POSITIVE_INFINITY;
export const HOME_TESTIMONIAL_LIMIT = 4;

export type Testimonial = {
  type: TestimonialType;
  priority: number; // lower is higher priority; +infinity is the lowest
  quote: string;
  name: string;
  role: string;
  company: string;
  companyUrl: string;
  profileUrl: string;
};

// Replace these with real testimonials before publishing.
export const testimonials: Testimonial[] = [
  {
    type: TestimonialType.PROFESSIONAL,
    priority: 1,
    quote: "Danish is a quick learner with exceptional skills who takes full ownership of his work. His ability to approach problems from multiple angles made him a strong and valued team contributor.",
    name: "Aqil Nawaz",
    role: "Co-founder & Managing Director",
    company: "Rex Technologies",
    companyUrl: "https://rextech.pk/",
    profileUrl: "https://www.linkedin.com/in/aqil-nawaz-4ab911161",
},
{
    type: TestimonialType.PROFESSIONAL,
    priority: 1,
    quote: "Danish treats every assigned responsibility like his own business — thinking ahead and delivering without constant follow-ups. His reliability, commitment, and focus on outcomes rather than just output make him stand out in any organization.",
    name: "Razi Siddiqui",
    role: "Co-founder & CEO",
    company: "Rex Technologies",
    companyUrl: "https://rextech.pk/",
    profileUrl: "https://www.linkedin.com/in/razi-siddiqui-68b22b130/",
},
{
    type: TestimonialType.COURSE,
    priority: 2,
    quote: "Danish was a supportive and easy-going group project partner who was always ready to contribute. His problem-solving approach and teamwork kept the project on track throughout.",
    name: "Mahima Rameshkumar Shenoy",
    role: "Salesforce Student Admin",
    company: "Division of IT - UMD",
    companyUrl: "https://umd.edu/",
    profileUrl: "https://www.linkedin.com/in/mahima-shenoy-035011212/",
},
{
    type: TestimonialType.COURSE,
    priority: 2,
    quote: "Even as an expert, Danish was always responsive and willing to help a beginner work through their part of a shared project. He is highly recommended for any employer or collaborator.",
    name: "Harshit Dharani",
    role: "Cybersecurity Engineer",
    company: "University of Maryland",
    companyUrl: "https://umd.edu/",
    profileUrl: "https://www.linkedin.com/in/harshit-dharani/",
},
{
    type: TestimonialType.PROFESSIONAL,
    priority: 2,
    quote: "Danish played a key role in helping me transition from Automation to Frontend Engineering, always ready to debug and assist with patience. He brings positive energy, performs well under pressure, and is someone any team can rely on.",
    name: "Marij Shehzad",
    role: "Sr. Software Engineer",
    company: "Retailo Technologies",
    companyUrl: "https://retailo.co/",
    profileUrl: "https://www.linkedin.com/in/marij-shahzad-83ba90162",
},
{
    type: TestimonialType.PROFESSIONAL,
    priority: 2,
    quote: "Danish is a hardworking, reliable developer with a strong command of JavaScript and excellent problem-solving skills who consistently takes ownership of challenging tasks. He is also adaptable across tech stacks and a great teammate overall.",
    name: "Hafiz Uzair Raza",
    role: "Sr. Software Engineer",
    company: "Retailo Technologies",
    companyUrl: "https://retailo.co/",
    profileUrl: "https://www.linkedin.com/in/uzairraza120",
},
{
    type: TestimonialType.PROFESSIONAL,
    priority: 3,
    quote: "Danish is a strong engineer who demonstrated clear ownership working on high-impact platforms like WMS and StockFlo, contributing across backend, frontend, and mobile. He translates complex requirements into scalable solutions and is the kind of engineer who elevates everyone around him.",
    name: "Abdul Qadir",
    role: "Sr. Software Engineer",
    company: "Retailo Technologies",
    companyUrl: "https://retailo.co/",
    profileUrl: "https://www.linkedin.com/in/abdul-qadir-63b649196/",
},
{
    type: TestimonialType.PROFESSIONAL,
    priority: 3,
    quote: "Danish is someone you can always rely on — skilled, detail-oriented, and consistently calm and positive in his approach. Beyond his technical abilities, he is a genuinely supportive team player who makes collaboration both productive and enjoyable.",
    name: "Muhammad Omer Naseem",
    role: "Senior Wordpress Developer",
    company: "Rex Technologies",
    companyUrl: "https://rextech.pk/",
    profileUrl: "https://www.linkedin.com/in/muhammad-omer-naseem-166484179/",
},
{
    type: TestimonialType.PROFESSIONAL,
    priority: 4,
    quote: "Danish delivered high-quality development work consistently across Rex Technologies, a shared startup, and multiple freelance projects. He collaborates seamlessly and aligns technical execution with broader business goals, making him a reliable and professional development partner.",
    name: "Nouman Akhtar",
    role: "SEO Specialist",
    company: "Rex Technologies",
    companyUrl: "https://rextech.pk/",
    profileUrl: "https://www.linkedin.com/in/nouman-akhtar-bal/",
},
{
    type: TestimonialType.COURSE,
    priority: 2,
    quote: "Danish single-handedly set up the Terraform infrastructure and designed the entire AWS architecture with precision and on schedule. His deep knowledge of cloud architecture was the primary reason the project was completed successfully.",
    name: "Jayashree Nivedhitha Venkatesan",
    role: "Software Engineer",
    company: "University of Maryland",
    companyUrl: "https://umd.edu/",
    profileUrl: "https://www.linkedin.com/in/jayashreenivedhithavenkatesan",
},
{
    type: TestimonialType.COURSE,
    priority: 2,
    quote: "Danish quietly raises the bar for everyone by taking ownership of complex infrastructure and security challenges with confidence and precision. His ability to not just identify but actually fix vulnerabilities made the project smoother, more secure, and less stressful for the whole team.",
    name: "Riti Dobariya",
    role: "Graduate Student",
    company: "University of Maryland",
    companyUrl: "https://umd.edu/",
    profileUrl: "https://www.linkedin.com/in/ritidobariya/",
},
{
    type: TestimonialType.COURSE,
    priority: 2,
    quote: "Danish brought a structured and organized approach to a large-scale, team-based project that required seamless collaboration. His discipline and method stood out throughout the effort.",
    name: "Joyson Gaurea",
    role: "Prompt / AI Engineer",
    company: "University of Maryland",
    companyUrl: "https://umd.edu/",
    profileUrl: "https://www.linkedin.com/in/joyson-gaurea/",
},
{
    type: TestimonialType.COURSE,
    priority: 1,
    quote: "Danish was an exceptionally reliable and communicative teammate during our Capstone project, leading the team through stressful moments with focus and composure. His dedication — including late nights to finalize the work — motivated everyone and ensured the team finished strong.",
    name: "Wonjae Kim",
    role: "Student",
    company: "University of Maryland",
    companyUrl: "https://umd.edu/",
    profileUrl: "https://wkim-dev.tech/",
},
];

export function getTestimonialsByPriority(items: Testimonial[] = testimonials): Testimonial[] {
  return [...items].sort((a, b) => {
    if (a.priority === b.priority) return a.name.localeCompare(b.name);
    return a.priority - b.priority;
  });
}

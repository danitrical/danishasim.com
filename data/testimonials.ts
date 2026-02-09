export enum TestimonialType {
  PROFESSIONAL = "PROFESSIONAL",
  COURSE = "COURSE",
}

export const LOWEST_TESTIMONIAL_PRIORITY = Number.POSITIVE_INFINITY;
export const HOME_TESTIMONIAL_LIMIT = 6;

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
    quote:
      "I found Danish to be a very quick learner with exceptional skills in his field. He is highly responsive, responsible, and always takes ownership of his work. One thing I really appreciated about Danish was his ability to look at problems from different angles and come up with smart, effective solutions. His attitude and skill set made him a strong contributor to the team, and I wish him all the best for his future.",
    name: "Aqil Nawaz",
    role: "Co-founder & Managing Director ",
    company: "Rex Technologies",
    companyUrl: "https://rextech.pk/",
    profileUrl: "https://www.linkedin.com/in/aqil-nawaz-4ab911161",
  },
  {
    type: TestimonialType.PROFESSIONAL,
    priority: 1,
    quote:
      `Danish Asim is one of those team members who doesn’t just do tasks — he takes full ownership.
        Once a responsibility is assigned, he treats it like his own business. He thinks ahead, solves problems proactively, and ensures delivery without constant follow-ups.
        What I value most about Danish is his sense of responsibility, reliability, and commitment. He genuinely cares about the outcome, not just the output — and that makes a huge difference in any growing organization.`,    
    name: "Razi Siddiqui",
    role: "Co-founder & CEO",
    company: "Rex Technologies",
    companyUrl: "https://rextech.pk/",
    profileUrl: "https://www.linkedin.com/in/razi-siddiqui-68b22b130/",
  },
  {
    type: TestimonialType.COURSE,
    priority: 2,
    quote:
      `Working with Danish on our group project was a great experience. He was supportive, easy to work with, and always ready to contribute. His problem-solving approach and teamwork made a big difference in keeping the project on track. I’d gladly work with him again.`,    
    name: "Mahima Rameshkumar Shenoy",
    role: "Salesforce Student Admin",
    company: "Division of IT - UMD",
    companyUrl: "https://umd.edu/",
    profileUrl: "https://www.linkedin.com/in/mahima-shenoy-035011212/",
  },
  {
    type: TestimonialType.COURSE,
    priority: 2,
    quote:
      `Danish was already a pro in his field and me as a beginner, kept reaching out to him for help with my part of the group project. He was always responsive and helpful and always made time to help me out. I highly recommend Danish to any employer or anyone looking to collaborate with him on a project.`,    
    name: "Harshit Dharani",
    role: "Cybersecurity Engineer",
    company: "University of Maryland",
    companyUrl: "https://umd.edu/",
    profileUrl: "https://www.linkedin.com/in/harshit-dharani/",
  },
  {
    type: TestimonialType.PROFESSIONAL,
    priority: 2,
    quote:
      "Danish was one of the few people who really helped me in transitioning from Automation Engineer to Frontend Engineer. He also listened to my question and helped me debug those stupid mistakes. He is gem of a person. He brings in positive energy and performs very well in crunch situation. Anyone can relay on him. It was great experience working him. We used to have great coffee session enjoying conversations and talking about the Technology and how we can help each other in evolving and adapt to the new trends of the technology. I wish him all success and great future ahead.",
    name: "Marij Shehzad",
    role: "Sr. Software Engineer",
    company: "Retailo Technologies",
    companyUrl: "https://retailo.co/",
    profileUrl: "https://www.linkedin.com/in/marij-shahzad-83ba90162",
  },
  {
    type: TestimonialType.PROFESSIONAL,
    priority: 2,
    quote:
      "I had the pleasure of working with Danish at Retailo, and he consistently proved to be hardworking, reliable, and dedicated. He has a strong command of JavaScript, clear technical concepts, and excellent problem-solving skills. No matter how challenging the task, he always takes ownership and delivers quality results. He is also adaptable to other tech stacks and a great teammate to work with. I highly recommend Danish as a skilled and committed developer.",
    name: "Hafiz Uzair Raza",
    role: "Sr. Software Engineer",
    company: "Retailo Technologies",
    companyUrl: "https://retailo.co/",
    profileUrl: "https://www.linkedin.com/in/uzairraza120",
  },
  {
    type: TestimonialType.PROFESSIONAL,
    priority: 3,
    quote:
      `Danish is a strong, reliable engineer who shows clear ownership and leadership in execution. At Retailo, he worked on high-impact platforms like WMS and StockFlo, contributing across backend (NestJS, Express.js, Prisma, MySQL, Elasticsearch), frontend (React.js), and mobile (React Native).
       He consistently translated product and operational requirements into scalable technical solutions, improved system performance using AWS services and maintained a high bar for code quality and stability. Danish communicates clearly, takes responsibility for outcomes, and can be trusted with complex, mission-critical work.
       He’s the kind of engineer who elevates the team around him.`,
    name: "Abdul Qadir",
    role: "Sr. Software Engineer",
    company: "Retailo Technologies",
    companyUrl: "https://retailo.co/",
    profileUrl: "https://www.linkedin.com/in/abdul-qadir-63b649196/",
  },
  {
    type: TestimonialType.PROFESSIONAL,
    priority: 3,
    quote:
      "I’ve had the pleasure of working with Danish, and I can confidently say he’s someone you can always rely on. He’s skilled, detail-oriented, and approaches every task with a calm and positive mindset. Beyond his technical abilities, Danish is a genuinely supportive and a great team player. Working with him has been both productive and enjoyable.",
    name: "Muhammad Omer Naseem",
    role: "Senior Wordpress Developer",
    company: "Rex Technologies",
    companyUrl: "https://rextech.pk/",
    profileUrl: "https://www.linkedin.com/in/muhammad-omer-naseem-166484179/",
  },
  {
    type: TestimonialType.PROFESSIONAL,
    priority: 4,
    quote:
      "I’ve worked with Danish Asim across Rex Technologies, our startup NOD Origin, and multiple freelance projects. He consistently delivered high-quality development work, collaborated seamlessly across teams, and aligned technical execution with business and SEO goals. I’d confidently recommend him as a reliable, skilled, and professional development partner.",
    name: "Nouman Akhtar",
    role: "SEO Specialist",
    company: "Rex Technologies",
    companyUrl: "https://rextech.pk/",
    profileUrl: "https://www.linkedin.com/in/nouman-akhtar-bal/",
  },
  {
    type: TestimonialType.COURSE,
    priority: 2,
    quote:
      "Danish was very smart in setting up the terraform entirely and was able to design the entire AWS architecture perfectly. He was pitch perfect on the timeline and ensured everything was done in a systematic way . He had immense knowledge on cloud architecture and technicalities. It was great working with him . He was the main reason for the successful completion of the project.",
    name: "Jayashree Nivedhitha Venkatesan",
    role: "Software Engineer",
    company: "University of Maryland",
    companyUrl: "https://umd.edu/",
    profileUrl: "https://www.linkedin.com/in/jayashreenivedhithavenkatesan",
  },
  {
    type: TestimonialType.COURSE,
    priority: 2,
    quote:
      "Danish is one of those teammates who quietly raises the bar for everyone. During our Cloud Security project, he consistently took ownership of complex infrastructure and database-related challenges and approached them with confidence and precision. He has a sharp eye for identifying security vulnerabilities and, more importantly, the patience and skill to actually fix them instead of just pointing them out. Working with him made the project smoother, more secure, and honestly less stressful. I’d happily work with him again on any security-focused or cloud-heavy project.",
    name: "Riti Dobariya",
    role: "Graduate Student",
    company: "University of Maryland",
    companyUrl: "https://umd.edu/",
    profileUrl: "https://www.linkedin.com/in/ritidobariya/",
  },
  {
    type: TestimonialType.COURSE,
    priority: 2,
    quote:
      "Danish exhibits structure to his work, displayed his organized and structured approach in a team-based effort where the project was at scale and needed seamless collaboration",
    name: "Joyson Gaurea",
    role: "Prompt / AI Engineer",
    company: "University of Maryland",
    companyUrl: "https://umd.edu/",
    profileUrl: "https://www.linkedin.com/in/joyson-gaurea/",
  },
  {
    type: TestimonialType.COURSE,
    priority: 1,
    quote:
      `Working with him during our Capstone (CMSC473) was a great experience. He is extremely responsible and someone you can truly rely on when things get challenging. Communication was always clear and proactive, which made teamwork smooth and efficient throughout the project.
      What impressed me the most was his leadership and commitment. Even during stressful moments near the deadline, he stayed focused, guided the team forward, and made sure we finished strong. I still remember the nights we stayed up together to finalize everything. His dedication and work ethic motivated the entire team.
      If I had the chance, I would gladly work with him again. Any team would be lucky to have someone with this level of ownership, reliability, and leadership.`,
    name: "Wonjae Kim",
    role: "Student",
    company: "University of Maryland",
    companyUrl: "https://umd.edu/",
    profileUrl: "https://wkim-dev.tech/",
  }
];

export function getTestimonialsByPriority(items: Testimonial[] = testimonials): Testimonial[] {
  return [...items].sort((a, b) => {
    if (a.priority === b.priority) return a.name.localeCompare(b.name);
    return a.priority - b.priority;
  });
}

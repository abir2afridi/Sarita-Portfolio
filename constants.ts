import { Project, Testimonial, ExperienceItem, EducationItem } from './types';

export const PERSONAL_INFO = {
  name: "Sarita Smith",
  role: "Graphic Designer / Photographer",
  shortBio: "Graphic Designer / Photographer",
  longBio: "Veriatis erroris eserum fuga. Pa cusaper rovitin nonsequos aceate cus veribearum intur? Quis et eos arumquae periae nonet apelitiore comnim volore reptus undebitas si cus estem hariaeped quosaere vitemqu isquam facest quia volupta cum sus.",
  email: "hello@sarita.design",
  phone: "+1 (555) 123-4567",
  address: "San Francisco, CA",
  socials: {
    linkedin: "#",
    twitter: "#",
    instagram: "#"
  }
};

export const FUN_FACTS = [
  { label: "Years Experience", value: "10+" },
  { label: "Projects Done", value: "450" },
  { label: "Won Awards", value: "65" },
  { label: "Happy Clients", value: "300+" },
  { label: "Followers", value: "650K" },
  { label: "New Videos", value: "+10" },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 1,
    role: "Senior Graphic Designer",
    company: "Creative Studio X",
    period: "2019 - Present",
    description: "Leading a team of designers to create stunning visuals for global brands."
  },
  {
    id: 2,
    role: "Web Designer",
    company: "Tech Solutions Inc.",
    period: "2016 - 2019",
    description: "Designed responsive user interfaces for web and mobile applications."
  },
  {
    id: 3,
    role: "Junior Designer",
    company: "StartUp Hub",
    period: "2014 - 2016",
    description: "Assisted senior designers and created marketing materials."
  }
];

export const EDUCATION: EducationItem[] = [
  {
    id: 1,
    degree: "Master in Graphic Design",
    school: "Design Academy",
    period: "2012 - 2014",
    description: "Specialized in brand identity and typography."
  },
  {
    id: 2,
    degree: "Bachelor of Arts",
    school: "University of Arts",
    period: "2008 - 2012",
    description: "Major in Fine Arts with a minor in Digital Media."
  },
  {
    id: 3,
    degree: "Web Design Certification",
    school: "Online Tech School",
    period: "2015",
    description: "Intensive course on HTML, CSS, and UI/UX principles."
  }
];

export const PORTFOLIO: Project[] = [
  { id: 1, title: "Brand Identity", category: "Print Design", image: "https://picsum.photos/400/300?random=1" },
  { id: 2, title: "Website Redesign", category: "Web Design", image: "https://picsum.photos/400/300?random=2" },
  { id: 3, title: "Fashion Shoot", category: "Photography", image: "https://picsum.photos/400/300?random=3" },
  { id: 4, title: "Magazine Layout", category: "Print Design", image: "https://picsum.photos/400/300?random=4" },
  { id: 5, title: "App UI", category: "Web Design", image: "https://picsum.photos/400/300?random=5" },
  { id: 6, title: "Nature Photography", category: "Photography", image: "https://picsum.photos/400/300?random=6" },
];

export const TESTIMONIALS: Testimonial[] = [
  { id: 1, name: "Oliver Smith", role: "CEO, TechCorp", text: "Sarita is an amazing designer. She understood our vision perfectly.", image: "https://picsum.photos/100/100?random=10" },
  { id: 2, name: "Janny Doe", role: "Marketing Director", text: "Professional, creative, and timely. Highly recommended!", image: "https://picsum.photos/100/100?random=11" },
  { id: 3, name: "Luna Lovegood", role: "Freelancer", text: "Her photography skills are unmatched. The photos were beautiful.", image: "https://picsum.photos/100/100?random=12" },
  { id: 4, name: "Marko Polo", role: "Entrepreneur", text: "Great attention to detail and excellent communication throughout.", image: "https://picsum.photos/100/100?random=13" },
];

export const NAV_LINKS = [
  { id: 'hero', label: 'Home', icon: 'Home' },
  { id: 'about', label: 'About Me', icon: 'User' },
  { id: 'resume', label: 'Resume', icon: 'FileText' },
  { id: 'portfolio', label: 'Portfolio', icon: 'Briefcase' },
  { id: 'testimonials', label: 'Testimonials', icon: 'MessageSquare' },
  { id: 'contact', label: 'Contact', icon: 'Mail' },
];

// Types pour les données du site

export interface HeaderData {
  title: string;
  paragraph: string;
}

export interface AboutData {
  paragraph: string;
  Why: string[];
  Why2: string[];
}

export interface GalleryItem {
  title: string;
  largeImage: string;
  smallImage: string;
}

export interface Service {
  icon: string;
  name: string;
  text: string;
}

export interface Testimonial {
  img: string;
  text: string;
  name: string;
}

export interface TeamMember {
  img: string;
  name: string;
  job: string;
}

export interface ContactData {
  address: string;
  phone: string;
  email: string;
  facebook: string;
  twitter: string;
  youtube: string;
}

export interface Feature {
  icon: string;
  title: string;
  text: string;
}

export interface LandingPageData {
  Header: HeaderData;
  About: AboutData;
  Gallery: GalleryItem[];
  Services: Service[];
  Testimonials: Testimonial[];
  Team: TeamMember[];
  Contact: ContactData;
  Features: Feature[];
}

export interface Skill {
  name: string;
  level: string;
}

export interface Project {
  title: string;
  technologies: string;
  description: string;
  github: string;
}

export interface JobApplication {
  id: number;
  personalInformation: {
    fullName: string;
    email: string;
    phone: string;
    dob: string;
    gender: string;
    address: string;
    city: string;
    pin: string;
  };
  educationalInformation: {
    qualification: string;
    specialization: string;
    college: string;
    graduationYear: number;
    percentage: number;
  };
  professionalInformation: {
    jobRole: string;
    experienceType: string;
    years: number | null;
    previousCompany: string;
    salary: number;
    location: string;
    noticePeriod: string;
  };
  accountInformation: {
    username: string;
    terms: boolean;
  };
  skills: Skill[];
  projects: Project[];
}

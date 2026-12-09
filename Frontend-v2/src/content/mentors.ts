/**
 * Seedqura Learnings mentors — photos live in /public/media/mentors.
 */

export type Mentor = {
  id: string;
  name: string;
  shortName: string;
  role: string;
  org: string;
  image: string;
};

export const MENTORS: Record<string, Mentor> = {
  bhavna: {
    id: "bhavna",
    name: "Dr. Bhavna Gupta",
    shortName: "Dr. Bhavna",
    role: "AI on the care floor",
    org: "AIIMS Rishikesh",
    image: "/media/mentors/bhavna.jpg",
  },
  vaibhav: {
    id: "vaibhav",
    name: "Dr. S. Vaibhav",
    shortName: "Dr. Vaibhav",
    role: "Building what ships",
    org: "Startup mentoring",
    image: "/media/mentors/vaibhav.jpg",
  },
};

export const CLINIC_MENTORS = [MENTORS.bhavna, MENTORS.vaibhav] as const;

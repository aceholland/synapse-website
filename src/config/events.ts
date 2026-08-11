export interface EventTimelineItem {
  date: string;
  title: string;
  description: string;
}

export interface Coordinator {
  name: string;
  role: string;
  phone: string;
  email: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface EventData {
  id: string; // url slug (e.g. 'eureka', 'nexus-hackathon')
  title: string;
  shortDescription: string;
  longDescription: string;
  tagline: string;
  category: 'Startup' | 'Hackathon' | 'Robotics' | 'Business';
  date: string;
  time: string;
  venue: string;
  status: 'Open' | 'Closing Soon' | 'Filling Fast' | 'Past';
  registrationClosed: boolean;
  isTeamAllowed: boolean;
  minTeamSize?: number;
  maxTeamSize?: number;
  image: string; // Placeholder or generated asset
  prizePool: string;
  registrationFee: string;
  timeline: EventTimelineItem[];
  coordinators: Coordinator[];
  faqs: FAQItem[];
}

export const events: EventData[] = [
  {
    id: "eureka",
    title: "EUREKA 2026",
    shortDescription: "The flagship startup case-study challenge and business model competition of E-Cell TIU, in collaboration with NEC×IIT Bombay.",
    longDescription: "Eureka is E-Cell TIU's premier national business model competition. It is designed to bridge the gap between brilliant ideas and viable ventures. Over a multi-stage program, participants receive extensive mentoring, pitch directly to industry leading VCs, and compete for a path to the National Entrepreneurship Challenge at IIT Bombay.",
    tagline: "Where Ideas Synapse into Enterprises.",
    category: "Startup",
    date: "March 12-14, 2026",
    time: "10:00 AM - 05:00 PM",
    venue: "Main Auditorium & Seminar Halls, TIU Campus",
    status: "Closing Soon",
    registrationClosed: false,
    isTeamAllowed: true,
    minTeamSize: 2,
    maxTeamSize: 4,
    image: "/events/eureka.webp",
    prizePool: "₹2,50,000 + Direct entry to NEC IIT Bombay",
    registrationFee: "₹499 per team",
    timeline: [
      {
        date: "Feb 20, 2026",
        title: "Registration Deadline",
        description: "Submit your team details and upload your preliminary pitch deck before midnight."
      },
      {
        date: "Feb 25, 2026",
        title: "Mentorship Phase",
        description: "Selected Top 20 teams get paired with industry veterans to refine their business canvas."
      },
      {
        date: "March 5, 2026",
        title: "Semi-Final Pitches",
        description: "Present your detailed feasibility report to our screening jury panel."
      },
      {
        date: "March 12-14, 2026",
        title: "Grand Finale",
        description: "The ultimate pitch-off on the TIU main stage in front of VCs and angel networks."
      }
    ],
    coordinators: [
      {
        name: "Arpan Roy",
        role: "President, E-Cell TIU",
        phone: "+91 98765 43210",
        email: "arpan.roy@ecelltiu.in"
      },
      {
        name: "Sneha Sen",
        role: "Events Lead, E-Cell",
        phone: "+91 87654 32109",
        email: "sneha.sen@ecelltiu.in"
      }
    ],
    faqs: [
      {
        question: "What is the association with NEC×IIT Bombay?",
        answer: "E-Cell TIU is partnering with the National Entrepreneurship Challenge (NEC) by IIT Bombay. Winners of Eureka 2026 get direct entry and registration waivers for the next stage of NEC IIT Bombay, along with exclusive incubation support."
      },
      {
        question: "Can an individual participate solo?",
        answer: "Eureka is strictly a team competition. Teams must consist of 2 to 4 members. If you are looking for a team, feel free to join our E-Cell Discord channel to find co-founders."
      },
      {
        question: "What should be included in the pitch deck?",
        answer: "Your initial pitch deck (PDF format, max 10 slides) should outline: Problem Statement, Solution, Target Market, Business Model, Current Traction (if any), and Team Composition."
      },
      {
        question: "Are students from other universities eligible?",
        answer: "Yes, Eureka is open to all university undergraduate and postgraduate students across India. You only need to provide valid student identification during registrations."
      }
    ]
  },
  {
    id: "nexus-hackathon",
    title: "NEXUS 2026",
    shortDescription: "A high-octane 36-hour product development sprint solving real-world challenges in Web3, AI, and Sustainability.",
    longDescription: "Nexus Hackathon is E-Cell TIU's annual tech sprint designed to push coders, designers, and creators to their limits. With hardware labs open 24/7, high-speed connectivity, and live mentorship, teams will build functional prototypes addressing major industrial problem statements.",
    tagline: "Code the future, block by block.",
    category: "Hackathon",
    date: "April 08-10, 2026",
    time: "09:00 AM (Overnight)",
    venue: "Advanced Labs Block, TIU Campus",
    status: "Open",
    registrationClosed: false,
    isTeamAllowed: true,
    minTeamSize: 1,
    maxTeamSize: 4,
    image: "/events/nexus.webp",
    prizePool: "₹1,50,000 + Cloud Credits & Goodies",
    registrationFee: "Free",
    timeline: [
      {
        date: "March 25, 2026",
        title: "Registration Closes",
        description: "Standard developer profiles and GitHub links submission."
      },
      {
        date: "April 8, 09:00 AM",
        title: "Hackathon Begins",
        description: "Problem statements released. Hacking kicks off."
      },
      {
        date: "April 9, 10:00 PM",
        title: "Mid-way Evaluation",
        description: "Submit repository links and MVP blueprints to mentors."
      },
      {
        date: "April 10, 04:00 PM",
        title: "Final Expo",
        description: "Live demonstrations in front of tech leads and recruiters."
      }
    ],
    coordinators: [
      {
        name: "Ritobroto Dey",
        role: "Tech Lead, E-Cell",
        phone: "+91 76543 21098",
        email: "ritobroto.dey@ecelltiu.in"
      }
    ],
    faqs: [
      {
        question: "Is there any registration fee?",
        answer: "No, Nexus Hackathon is completely free to participate. Food, drinks, and sleeping arrangements will be provided on campus."
      },
      {
        question: "Can I register as an individual?",
        answer: "Yes, you can register solo. We will hold a team-formation session right before the event starts to help solo hackers join teams."
      }
    ]
  },
  {
    id: "pitch-tank",
    title: "PITCH TANK 5.0",
    shortDescription: "Secure equity-free funding and spot investments from prominent angel syndicates and venture capitalists.",
    longDescription: "Our signature elevator pitch event brings active angel investors right to the campus. If you have an active startup with early revenue or a working MVP, this is your chance to raise spot checks up to ₹10 Lakhs in seed investments.",
    tagline: "Your 5-minute window to scale.",
    category: "Business",
    date: "May 18, 2026",
    time: "02:00 PM - 06:00 PM",
    venue: "Corporate Seminar Hall, TIU",
    status: "Filling Fast",
    registrationClosed: false,
    isTeamAllowed: true,
    minTeamSize: 1,
    maxTeamSize: 3,
    image: "/events/pitchtank.webp",
    prizePool: "Up to ₹10,00,000 Spot Funding Equity/Convertible Note",
    registrationFee: "₹299 per startup",
    timeline: [
      {
        date: "May 1, 2026",
        title: "Pitch Deck & Financials Submission",
        description: "Submit details regarding product metrics, revenue models, and valuation."
      },
      {
        date: "May 10, 2026",
        title: "Shorlist Notification",
        description: "The top 8 startups are selected for the main pitch room."
      },
      {
        date: "May 18, 2026",
        title: "Pitch Tank Live",
        description: "5-minute pitch followed by 10 minutes of intense Q&A with sharks."
      }
    ],
    coordinators: [
      {
        name: "Debolina Paul",
        role: "Corporate Relations",
        phone: "+91 65432 10987",
        email: "debolina.paul@ecelltiu.in"
      }
    ],
    faqs: [
      {
        question: "What stage of startup is expected?",
        answer: "We expect startups to have at least a working prototype (MVP) or early customers/traction. Ideation-stage concepts are better suited for Eureka."
      },
      {
        question: "Is the investment equity-free?",
        answer: "The funding comes directly from independent VCs and angel investors. Terms of investment (equity, debt, or SAFEs) are negotiated directly between the investor and the founders during the session."
      }
    ]
  },
  {
    id: "robo-clash",
    title: "ROBO-CLASH: COLLISION COURSE",
    shortDescription: "The ultimate mechanical warfare event. Design custom metal beasts and dominate the hazard-filled arena.",
    longDescription: "Get ready for high-speed mechanical destruction. Robo-Clash is a combat robotics competition featuring 15kg and 8kg weight categories. Pit your custom-built robots against each other in our fully enclosed steel combat arena containing pneumatic flippers, rotating drum hazards, and spikes.",
    tagline: "Build, battle, survive.",
    category: "Robotics",
    date: "June 05-06, 2026",
    time: "11:00 AM - 07:00 PM",
    venue: "Main Ground Exhibition Arena, TIU",
    status: "Open",
    registrationClosed: false,
    isTeamAllowed: true,
    minTeamSize: 2,
    maxTeamSize: 5,
    image: "/events/roboclash.webp",
    prizePool: "₹1,00,000 Cash Prize + Best Design Trophy",
    registrationFee: "₹999 per team",
    timeline: [
      {
        date: "May 20, 2026",
        title: "Robot Specs Submission",
        description: "Upload your CAD files, battery specs, and safety layout plans for verification."
      },
      {
        date: "June 5, 2026",
        title: "Weigh-in & Safety Clearances",
        description: "All bots undergo weapon safety, weight inspection, and fail-safe testing."
      },
      {
        date: "June 6, 2026",
        title: "Knockout Battles",
        description: "Double elimination bracket fights leading up to the grand final clash."
      }
    ],
    coordinators: [
      {
        name: "Abhinandan Bose",
        role: "Robotics Head, E-Cell",
        phone: "+91 54321 09876",
        email: "abhinandan.bose@ecelltiu.in"
      }
    ],
    faqs: [
      {
        question: "What are the robot weight limits?",
        answer: "We support two categories: Featherweight (up to 15kg) and Beetleweight (up to 3kg). Robots must comply with detailed technical blueprints which will be shared upon registration."
      },
      {
        question: "Is wireless control mandatory?",
        answer: "Yes. All robots must be controlled wirelessly. Tethered control systems are strictly prohibited for safety reasons. Frequencies must be declared during safety inspections."
      }
    ]
  }
];

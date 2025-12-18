import { FaLightbulb, FaPaintBrush, FaCode, FaReact, FaTools, FaNodeJs, FaDatabase, FaStripe, FaVuejs, FaFire, FaCloud, } from 'react-icons/fa';
import { RiJavascriptFill, RiReactjsLine, RiTailwindCssFill } from "react-icons/ri"
import { IoLogoHtml5 } from "react-icons/io";
import { SiCss3 } from "react-icons/si";
import { FaComments, FaUsers } from 'react-icons/fa';


import myPhoto from '../assets/tanya.jpg';
import portfolio from '../assets/tanya1.jpg'
import Expense from '../assets/abc.png'
import navgurukul from '../assets/navgurukul.jpg'
import movie from '../assets/movie.png'
export const assets = {
  myPhoto, portfolio,
}

export const aboutInfo = [
  {
    icon: FaLightbulb,
    title: 'Innovative',
    description: 'I love creating unique solutions to complex problems with cutting-edge technologies.',
    color: 'text-purple'
  },
  {
    icon: FaPaintBrush,
    title: 'Design Oriented',
    description: 'Beautiful design and user experience are at the heart of everything I create.',
    color: 'text-pink'
  },
  {
    icon: FaCode,
    title: 'Clean Code',
    description: 'I write maintainable, efficient code following best practices and modern patterns.',
    color: 'text-blue'
  }
];



export const skills = [
  {
    title: 'JavaScript',
    icon: RiJavascriptFill,
    description: 'A programming language used to create interactive and dynamic web content.',
    tags: ['React', 'JavaScript', 'HTML', '']
  },
  {
    title: 'HTML',
    icon: IoLogoHtml5,
    description: 'The standard markup language to structure content on the web.',
    tags: ['Node.js', 'Express', 'Django', 'Laravel']
  },
  {
    title: 'CSS',
    icon: SiCss3,
    description: 'Stylesheet language used to design and visually enhance web pages.',
    tags: ['MongoDB', 'PostgreSQL', 'MySQL', 'Firebase']
  },
  {
    title: 'React.JS',
    icon: RiReactjsLine,
    description: 'A JavaScript library for building modern, reusable, and interactive UI components.'

  },
  {
    title: 'TailwindCSS',
    icon: RiTailwindCssFill,
    description: 'A utility-first CSS framework for rapid and responsive UI design.'
  },
  {
    title: 'DOM Manipulation',
    icon: FaTools,
    description: 'Document Object Model that allows JavaScript to access and manipulate HTML elements dynamically.'

  }
];


export const softSkills = [
  {
    title: "Communication",
    icon: FaComments,
    description: "Ability to clearly express ideas and effectively convey information to others."
  },
  {
    title: "Teamwork",
    icon: FaUsers,
    description: "Collaborating well with others to achieve common goals in a productive way."
  },
  {
    title: "Problem Solving",
    icon: FaLightbulb,
    description: "Analyzing challenges and finding efficient, creative solutions."
  }
];


export const projects = [
  {
    title: "Expense Tracker",
    description: "A simple expense tracker that allows users to add and manage income and expenses, view their balance in real time, and keep financial records organized using JavaScript and DOM manipulation.",
    image: Expense,
    tech: ["HTML, CSS, JavaScript"],
    demo: "https://tanyasingh3102006-cpu.github.io/expense/",
  }
  ,
  {
    title: "Movie Explorer Project",
    description: "Explore the latest and classic movies with detailed information, ratings, and trailers. Fetch movie data dynamically using APIs and create an interactive experience for movie enthusiasts.",
    image: movie,
    tech: ["HTML", "CSS", "JavaScript", "API Integration", "Responsive Design"],
    demo: "https://tanyasingh3102006-cpu.github.io/movie-website-/"


  },

  {
    title: "NavGurukul Website",
    description: "Developed a responsive website for NavGurukul featuring a RecipeBox module where users can create, customize, and manage recipe cards. The platform helps users organize recipes by adding ingredients and instructions in a simple and accessible way.",
    image: navgurukul,
    tech: ["React.js", "Tailwind CSS"],

    demo: "https://navgurukul-website2-u-git-659bd0-tanya-singhs-projects-80cfc737.vercel.app/",

  }
];

export const educations = [
  {
    degree: "Software Programming Computer Diploma",
    institution: "Navgurukul",
    location: "Bangalore, Karnataka, India",
    duration: "July 2024 - Current",
    description: "Currently pursuing a diploma focused on practical software programming skills."
  },
  {
    degree: "Training and Placement Specialist",
    institution: "NavGurukul",
    location: "Bangalore, Karnataka, India",
    duration: "October 2024 - February 2025",
    description: [
      "Helped organize training and placement activities for students.",
      "Conducted interviews and gave feedback to students.",
      "Arranged workshops to prepare students for jobs.",
      "Worked with mentors and recruiters to make the placement process smooth."
    ]

  }
];
import { IServiceItem } from "@/interfaces";

const services: IServiceItem[] = [
//   {
//     id: 1,
//     title: "Mobile App Development",
//     icons: [
//       "/skills/socket-io.png",
//       "/skills/dart.svg",
//       "/skills/flutter.svg",
//       "/skills/getx.png",
//       "/skills/firebase.svg",
//     ],
//     shortDescription:
//       "I create engaging mobile applications for your audience.",
//     description:
//       "I create captivating mobile apps from concept to deployment for iOS and Android. Using cutting-edge technologies, I ensure seamless performance, intuitive interfaces, and robust functionality that align with your business goals. Enjoy a flawless user experience and outstanding results.",
//   },
  {
    id: 2,
    title: "Web Development",
    icons: [
      "/skills/redux.svg",
      "/skills/react.svg",
      "/skills/nextjs.png",
      "/skills/html.svg",
      "/skills/css.svg",
    ],
    shortDescription: "Websites and web apps that are fast, responsive and easy to use",
    description:
      "From simple sites to e-commerce platforms, built with React, Next.js and Redux. Responsive on every screen and set up for search from the start.",
  },
  {
    id: 3,
    title: "Backend Development",
    icons: [
      "/skills/socket-io.png",
      "/skills/docker.png",
      "/skills/nodejs.svg",
      "/skills/express.svg",
      "/skills/aws.svg",
    ],
    shortDescription: "APIs and servers that hold up under real traffic",
    description:
      "REST APIs and real-time features with Node.js, Express and Socket.io, containerised with Docker and deployed to AWS, with security and performance in mind.",
  },
  {
    id: 4,
    title: "Product Strategy",
    icons: [
      "/skills/git.svg",
      "/images/collaboration.png",
      "/images/logical-thinking.png",
      "/images/analytical-skills.png",
      "/skills/ubuntu.png",
    ],
    shortDescription:
      "Clear goals, audience and roadmap before the first commit",
    description:
      "I work with you to define what the product needs to do, who it is for and what ships first, so the build matches the business goal.",
  },
//   {
//     id: 5,
//     title: "DevOps",
//     icons: [
//       "/skills/docker.svg",
//       "/skills/kubernetes.svg",
//       "/skills/aws.svg",
//       "/skills/jenkins.svg",
//       "/skills/terraform.svg",
//     ],
//     shortDescription: "I streamline development and operations processes",
//     description:
//       "I streamline development and operations processes through effective DevOps practices. I implement continuous integration and deployment pipelines, manage cloud infrastructure, and use containerization to ensure efficient, reliable, and scalable software delivery. Improve your workflow with DevOps solutions.",
//   },
  {
    id: 6,
    title: "Database Management",
    icons: [
      "/skills/mysql.svg",
      "/skills/postgresql.svg",
      "/skills/mongodb.svg",
      "/skills/redis.svg",
      "/skills/sqlite.svg",
    ],
    shortDescription: "Schemas and queries designed for the data you actually have",
    description:
      "SQL and NoSQL schema design, query tuning and data integrity across MySQL, PostgreSQL, MongoDB, Redis and SQLite.",
  },
];

export default services;

import { TimelineDataProps } from "@/types/Timeline/TimelineDataProps";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../ui/accordion";
import { Badge } from "../ui/badge";
import { MdLocationOn } from "react-icons/md";
import { FaExternalLinkSquareAlt } from "react-icons/fa";
import Link from "next/link";

const data: TimelineDataProps[] = [
  {
    key: "item-1",
    title: "Software Engineer @ Betha Sistemas",
    location: "Remote (Criciúma - Brazil)",
    companySite: "betha.com.br",
    dates: {
      start: "2022",
      end: "Present",
    },
    content:
      "Developed and optimized educational management systems, implementing key features, efficient SQL queries, and a new teacher app with React Native for enhanced user experience.",
    // content: [
    //   "Implemented and maintained new features in the education and school management system.",
    //   "Developed a new dashboard for managing municipal education networks, including optimized SQL queries, RESTful APIs, and frontend development.",
    //   "Created a new teacher system app using React Native and Expo to enhance user experience over the previous app.",
    // ],
    technologies: [
      "Java",
      "Spring Boot",
      "PostgreSQL",
      "AngularJs",
      "React Native",
    ],
  },
  {
    key: "item-2",
    title: "Software Engineer @ OWSE - Objects Web & Software Engineering",
    location: "Rio de Janeiro - Brazil",
    companySite: "owse.com.br",
    dates: {
      start: "2021",
      end: "2022",
    },
    content:
      "Enhanced logistics applications for Vila Velha (ES - Brazil) port, boosting operational efficiency, mentoring interns, and streamlining development through sprint planning and issue resolution.",
    // content: [
    //   "Modernized and implemented new features in logistics applications for the Vila Velha port, improving operational efficiency and process management.",
    //   "Trained interns, assisted in sprint planning, and resolved production issues, ensuring development process efficiency and quality.",
    // ],
    technologies: ["Java", "Spring Boot", "Oracle", "Vue.js", "TypeScript"],
  },
];

export const Timeline = () => {
  const getUrl = (url: string) => {
    return `https://${url}`;
  };

  return (
    <Accordion type="single" collapsible className="w-3/6 text-white">
      {data.map((item) => (
        <AccordionItem
          key={item.key}
          value={item.key}
          className="mb-4 border-0"
        >
          <AccordionTrigger className="bg-blue px-4 rounded-lg">
            <div className="w-full font-semibold text-white flex justify-between items-center">
              <span>{item.title}</span>

              <span className="mr-3">
                {item.dates.start} - {item.dates.end}
              </span>
            </div>
          </AccordionTrigger>
          <AccordionContent className="bg-blue-950 rounded-lg mt-4 p-4">
            <div className="px-2 flex flex-row justify-start items-center">
              <div className="flex flex-row items-center pr-2">
                <MdLocationOn size={22} />
                <span className="px-1">{item.location}</span>
              </div>

              <div className="flex flex-row items-center px-2">
                <FaExternalLinkSquareAlt size={20} />
                <Link
                  href={getUrl(item.companySite)}
                  target="_blank"
                  className="px-2"
                >
                  {item.companySite}
                </Link>
              </div>
            </div>

            <div className="px-2 pt-4 w-3/4">
              <p className="text-pretty">{item.content}</p>
            </div>

            <div className="px-2 pt-4">
              {item.technologies.map((tech, index) => (
                <Badge key={index} variant="secondary" className="mr-2">
                  {tech}
                </Badge>
              ))}
            </div>
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
};

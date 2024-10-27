import { Badge } from "../ui/badge";
import { MdWork } from "react-icons/md";

type Props = {
  key: number;
  title: string;
  dates: {
    start: string;
    end: string;
  };
  content: string;
};

export const TimelineCard: React.FC<Props> = ({
  key,
  content,
  dates,
  title,
}) => (
  <li key={key} className="mb-10 ms-6 w-3/4">
    <span className="absolute flex items-center justify-center w-5 h-5 bg-blue rounded-full -start-2.5"></span>
    <div className="items-center justify-between p-4 flex-col bg-gradient-to-tr from-blue-dark to-indigo-950 rounded-lg shadow-sm sm:flex">
      <div className="w-full font-semibold text-gray-500 flex justify-between items-center pb-4">
        <span>{title}</span>

        <Badge className="bg-blue-dark">
          {dates.start} - {dates.end}
        </Badge>
      </div>

      <div>
        <p className="text-sm text-gray-400">{content}</p>
      </div>
    </div>
  </li>
);

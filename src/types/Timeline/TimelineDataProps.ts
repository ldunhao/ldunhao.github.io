export type TimelineDataProps = {
    key: string;
    title: string;
    location: string;
    companySite: string;
    dates: {
      start: string;
      end: string;
    };
    content: string;
    technologies: string[];
};
import { Timeline } from "@/components/Timeline";

export const HomeTimeline = () => (
  <div className="w-11/12 h-5/6 flex justify-center items-center flex-col">
    <div className="mb-12 w-1/3 flex text-center">
      <h3 className="text-white text-7xl font-bold tet-wrap">
        Professional Experience
      </h3>
    </div>

    <Timeline />
  </div>
);

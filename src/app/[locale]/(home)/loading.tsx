import { HomeMapArea, HomeSidePanel } from "./_components";

const Loading = () => (
  <div className="flex min-h-0 flex-1">
    <HomeSidePanel />
    <HomeMapArea isLoading />
  </div>
);

export default Loading;

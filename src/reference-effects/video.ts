import { VideoStory } from "./video-story.js";
export { VideoStory };
export type { StoryTrack, VideoStoryProps } from "./video-story.js";
export const videoStoryEffect = {
  id: "refx-video-story",
  title: "视频分镜漫游",
  category: "动效与区块",
  motion: "滚动定位与横竖分轨",
  Component: VideoStory,
  sourceFile: "video-story.tsx",
};

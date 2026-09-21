
export type NewsSection =
  | "LATEST"
  | "ANNOUNCEMENT"
  | "EVENT"
  | "PROJECT"
  | "MEDIA";

type NewsForClassification = {
  title: string;
  content: string;
  category: string;
  image?: string | null;
  video?: string | null;
};

export function classifyNews(news: NewsForClassification): NewsSection {
  const category = news.category.trim().toLowerCase();

  /*
   * ANNOUNCEMENTS
   */
  const announcementCategories = [
    "education & health",
    "politics & public affairs",
    "announcement",
    "announcements",
    "public notice",
  ];

  if (announcementCategories.includes(category)) {
    return "ANNOUNCEMENT";
  }

  /*
   * EVENTS
   */
  const eventCategories = [
    "sports news",
    "culture & tourism",
    "event",
    "events",
  ];

  if (eventCategories.includes(category)) {
    return "EVENT";
  }

  /*
   * PROJECTS & ACHIEVEMENTS
   */
  const projectCategories = [
    "transport & infrastructure",
    "business & economy",
    "infrastructure",
    "development",
    "project",
    "projects",
    "projects & achievements",
  ];

  if (projectCategories.includes(category)) {
    return "PROJECT";
  }

  /*
   * MEDIA
   *
   * News containing an image or video is available
   * through the Media section when it has not already
   * been classified above.
   */
  if (news.image || news.video) {
    return "MEDIA";
  }

  /*
   * GENERAL / LATEST NEWS
   */
  return "LATEST";
}


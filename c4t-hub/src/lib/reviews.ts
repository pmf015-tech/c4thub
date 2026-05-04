export type Review = {
  id: string;
  quote: string;
  name: string;
  course: string;
  rating: number;
};

export const REVIEWS: ReadonlyArray<Review> = [
  {
    id: "r1",
    quote:
      "用咗 C4T 嘅筆記之後，考試前一晚 cheat sheet 直接救咗我。最後 A- 收尾，唔識感謝！",
    name: "Chloe L.",
    course: "IS2021 Big Data",
    rating: 5,
  },
  {
    id: "r2",
    quote:
      "FIN3101 嗰份 WACC 同 NPV 嘅 worked example 真係救命，formula sheet 入考場直接用。",
    name: "Marcus T.",
    course: "FIN3101 Financial Mgmt",
    rating: 5,
  },
  {
    id: "r3",
    quote:
      "由 GPA 2.7 拉返上 3.4，第一次見到 Dean's List 嘅可能性。系統真係 work。",
    name: "Stephanie K.",
    course: "CB Year 2 Bundle",
    rating: 5,
  },
  {
    id: "r4",
    quote:
      "Notion duplicate 完即用，11 科一個 dashboard。慳返我成個 reading week。",
    name: "Kevin Y.",
    course: "All-Access Pass",
    rating: 5,
  },
];

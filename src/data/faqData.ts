export interface FaqItem {
  id: number;
  question: string;
  answer: string;
}

const faqData: FaqItem[] = [
  {
    id: 1,
    question: 'Do I have to sign a long-term contract?',
    answer:
      'Actually beard single-origin coffee, twee 90s PBR Echo Park sartorial try-hard freegan Portland ennui. Selvage jean shorts 90s, Vice American Apparel try-hard food truck Shoreditch fap lomo Wes Anderson. Art party Thundercats High Life Tumblr',
  },
  {
    id: 2,
    question: 'Can I pay for a whole year?',
    answer:
      "Actually beard single-origin coffee, twee 90s PBR Echo Park sartorial try-hard freegan Portland ennui. Selvage jean shorts 90s, Vice American Apparel try-hard food truck Shoreditch fap lomo Wes Anderson. Art party Thundercats High Life Tumblr",
  },
  {
    id: 3,
    question: 'What if I need help?',
    answer:
      'Actually beard single-origin coffee, twee 90s PBR Echo Park sartorial try-hard freegan Portland ennui. Selvage jean shorts 90s, Vice American Apparel try-hard food truck Shoreditch fap lomo Wes Anderson. Art party Thundercats High Life Tumblr',
  },
];

export default faqData;

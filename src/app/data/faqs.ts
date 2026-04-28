export type FAQItem = {
  question: string;
  answer: string;
};

export const residentialFaqItems: FAQItem[] = [
  {
    question: "What areas do you service?",
    answer:
      "We proudly serve homeowners and small businesses throughout the Salt Lake Valley — including Riverton, Herriman, Draper, South Jordan, and surrounding communities. If you're a little outside that range, just ask — we're flexible!",
  },
  {
    question: "Do I need to buy the equipment myself?",
    answer:
      "Yes — we don't sell hardware directly. But you don't have to figure it out alone. We'll help you pick the right products for your home and budget, and we'll help you find the best deals from any retailer so you get the most value without the guesswork.",
  },
  {
    question: "What if something stops working after the installation?",
    answer:
      "We stand behind our work. If a tech issue comes up related to our installation, we'll come back and make it right. Members also enjoy priority support and discounted service rates all year long.",
  },
  {
    question: "Do I have to be a member to use your services?",
    answer:
      "Not at all — anyone can schedule service with us. Members simply get extra benefits like lower service pricing, faster scheduling, and a personal on-call tech team whenever they need help.",
  },
];

export const businessFaqItems: FAQItem[] = [
  {
    question: "Can your team help me audit what solutions I'm paying for?",
    answer:
      "Yes. We review internet, phone, and other tech services to reduce waste, improve value, and help you avoid common technology pitfalls.",
  },
  {
    question: "What is the average cost of IT support for a small business?",
    answer:
      "Most small businesses pay anywhere from $100 to $300 per hour for traditional IT contract services. Skyline offers a simpler and more affordable option starting at $200 per month.",
  },
  {
    question: "Do you offer on-site IT support in Salt Lake City?",
    answer:
      "Yes. We provide both remote and in-person support, with a strong focus on hands-on local service.",
  },
  {
    question: "Is outsourced IT better than hiring an employee?",
    answer:
      "For many small businesses, outsourced IT provides expert-level support at a fraction of the cost of hiring a full-time employee.",
  },
  {
    question: "What types of businesses do you work with?",
    answer:
      "We work with small to mid-sized businesses across industries that rely on technology to operate efficiently.",
  },
];

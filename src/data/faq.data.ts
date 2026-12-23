export interface IFaqItem {
  id: number;
  number: string;
  question: string;
  answer: string;
}

export const faqList: IFaqItem[] = [
  {
    id: 1,
    number: "01",
    question: "Eco Friendly To Drive",
    answer:
      "We maintain a modern fleet of hybrid and fuel-efficient vehicles that reduce carbon emissions while saving you money on fuel costs throughout your trip.",
  },
  {
    id: 2,
    number: "02",
    question: "How Old Do You Have To Be To Rent A Car?",
    answer:
      "You must be at least 21 years old with a valid driving license and national ID or passport to rent and drive a vehicle from our platform.",
  },
  {
    id: 3,
    number: "03",
    question: "Do You Rent To International Visitors?",
    answer:
      "Yes, international visitors can easily rent a car by providing a valid passport, visa details, and an International Driving Permit (IDP) alongside their home license.",
  },
  {
    id: 4,
    number: "04",
    question: "If Insurance Missing Need To Provide Other Proof",
    answer:
      "All our vehicles include basic road coverage. However, if you opt for personal third-party coverage, you will need to upload valid policy documentation during verification.",
  },
];

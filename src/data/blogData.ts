export interface ArticleSection {
  heading: string;
  paragraphs: string[];
  bulletsHeading?: string;
  bullets?: string[];
  boldTakeaway?: string;
}

export interface NumberedBenefit {
  title: string;
  description: string;
}

export interface ComparisonRow {
  feature: string;
  organicValue: string;
  chemicalValue: string;
}

export interface BlogPost {
  id: string;
  title: string;
  date: string;
  author: string;
  categories: string[];
  excerpt: string;
  content: string;
  imageKey: 'city-compost' | 'neem-cake' | 'psb';
  imageUrl?: string;
  introParagraphs?: string[];
  sections?: ArticleSection[];
  benefitsHeading?: string;
  numberedBenefits?: NumberedBenefit[];
  comparisonHeading?: string;
  comparisonColTitle?: string;
  comparisonRows?: ComparisonRow[];
  closingHeading?: string;
  closingText?: string;
}

export const INITIAL_BLOG_POSTS: BlogPost[] = [
  {
    id: 'city-compost-sustainable-agriculture',
    title:
      'City Compost: An Eco-Friendly Organic Fertilizer for Sustainable Agriculture',
    date: 'May 12, 2026',
    author: 'Dr Kamakshi Tomar',
    categories: ['Organic Fertilizer', 'Organic Manures (Bags)'],
    excerpt:
      'City Compost is an organic fertilizer produced from biodegradable organic matter through scientific composting processes. It is rich in humus and essential nutrients that help improve soil fertility, crop productivity, and long-term soil health naturally.',
    content:
      'City Compost is an organic fertilizer produced from biodegradable organic matter through scientific composting processes.',
    imageKey: 'city-compost',
    introParagraphs: [
      'City Compost is an organic fertilizer produced from biodegradable organic matter through scientific composting processes. It is rich in organic matter and essential nutrients that help improve soil fertility, crop productivity, and long-term soil health naturally.',
      'With growing awareness about sustainable agriculture and waste recycling, City Compost has become an essential organic input for farmers in Rajasthan seeking eco-friendly and cost-effective farming solutions.',
      'At Terrabotanics, we provide high-quality organic fertilizers from our Bundi farm unit designed to improve soil nutrition, support healthy crop growth, and promote environmentally responsible farming practices.',
    ],
    sections: [
      {
        heading: 'What is City Compost?',
        paragraphs: [
          'City Compost is organic manure prepared from segregated biodegradable organic materials such as vegetable matter, garden residue, and crop waste. The material undergoes controlled aerobic decomposition to produce nutrient-rich, stabilized organic fertilizer.',
          'It contains organic carbon, essential macro and micronutrients, and beneficial microbial matter that improve soil quality and crop growth.',
        ],
        boldTakeaway:
          'City Compost converts biodegradable organic waste into valuable organic fertilizer for sustainable agriculture.',
      },
      {
        heading: 'Importance of Organic Matter in Soil',
        paragraphs: [
          'Organic matter plays a vital role in maintaining healthy and fertile soil. Continuous use of synthetic chemical fertilizers can deplete soil humus and weaken soil structure over time.',
          'Organic fertilizers like City Compost help:',
        ],
        bullets: [
          'Improve soil fertility naturally',
          'Enhance soil structure and aeration',
          'Increase water holding capacity in dry climates',
          'Improve beneficial microbial activity',
          'Support balanced crop nutrition',
          'Promote sustainable agriculture',
        ],
        boldTakeaway:
          'Healthy soil organic matter is essential for long-term agricultural productivity.',
      },
      {
        heading: 'Nutrient Content of City Compost',
        paragraphs: [
          'City Compost contains several beneficial nutrients and organic compounds required for balanced plant growth.',
        ],
        bulletsHeading: 'Major Components Present:',
        bullets: [
          'Organic carbon',
          'Nitrogen (N)',
          'Phosphorus (P)',
          'Potassium (K)',
          'Micronutrients',
          'Humic substances',
          'Beneficial organic matter',
        ],
        boldTakeaway:
          'City Compost releases nutrients gradually and improves nutrient efficiency naturally.',
      },
    ],
    benefitsHeading: 'Benefits of City Compost',
    numberedBenefits: [
      {
        title: '1. Improves Soil Fertility',
        description:
          'City Compost enriches the soil with stabilized organic matter and essential nutrients.',
      },
      {
        title: '2. Enhances Soil Structure',
        description:
          'It improves soil texture, aeration, and root penetration across clay and sandy soils.',
      },
      {
        title: '3. Increases Water Holding Capacity',
        description:
          'Organic humus helps retain moisture and reduces water stress in Rajasthan crops.',
      },
      {
        title: '4. Improves Microbial Activity',
        description:
          'Beneficial soil microbes thrive in organically enriched soils, boosting nutrient cycling.',
      },
    ],
    comparisonHeading: 'City Compost vs Chemical Fertilizers',
    comparisonColTitle: 'City Compost',
    comparisonRows: [
      {
        feature: 'Nutrient Source',
        organicValue: 'Organic',
        chemicalValue: 'Synthetic chemicals',
      },
      {
        feature: 'Nutrient Release',
        organicValue: 'Slow and balanced',
        chemicalValue: 'Rapid release',
      },
      {
        feature: 'Soil Health',
        organicValue: 'Improves fertility and structure',
        chemicalValue: 'Excess use may reduce soil quality',
      },
      {
        feature: 'Organic Matter',
        organicValue: 'High',
        chemicalValue: 'Very low',
      },
      {
        feature: 'Environmental Impact',
        organicValue: 'Eco-friendly',
        chemicalValue: 'Higher pollution risk',
      },
      {
        feature: 'Sustainability',
        organicValue: 'Excellent',
        chemicalValue: 'Limited',
      },
    ],
    closingHeading: 'Role of City Compost in Sustainable Agriculture',
    closingText:
      'Widely used in field crops, orchards, nurseries, and home gardens, City Compost helps Terrabotanics farmers build resilient, living soils season after season.',
  },
  {
    id: 'neem-cake-healthy-soil-farming',
    title:
      'Neem Cake (Neemkhali): A Natural Organic Fertilizer for Healthy Soil and Sustainable Farming',
    date: 'May 12, 2026',
    author: 'Dr Kamakshi Tomar',
    categories: ['Organic Fertilizer', 'Organic Manures (Bags)'],
    excerpt:
      'Neem Cake, also known as Neemkhali, is one of the most effective organic fertilizers widely used in agriculture for improving soil fertility and protecting crops naturally. It is obtained after cold-pressing neem kernels and contains bioactive compounds beneficial for plant roots.',
    content:
      'Neem Cake (Neemkhali) is a natural dual-purpose organic manure and soil protector.',
    imageKey: 'neem-cake',
    introParagraphs: [
      'Neem Cake, commonly known as Neemkhali, is a nutrient-dense organic residue obtained after cold-pressing neem seed kernels. It serves as both a slow-release organic fertilizer and a natural root protector.',
      'At Terrabotanics in Bundi, Rajasthan, our Neem Cake Manure is carefully processed to preserve bioactive compounds like azadirachtin while delivering rich organic nitrogen to crops.',
    ],
    sections: [
      {
        heading: 'What is Neem Cake (Neemkhali)?',
        paragraphs: [
          'Neem Cake is 100% natural oilcake produced from neem kernels. Unlike synthetic inputs, it enriches the soil with organic carbon while naturally deterring soil-borne pests such as nematodes and termites.',
        ],
        boldTakeaway:
          'Neem Cake nourishes crops while protecting the root zone naturally.',
      },
      {
        heading: 'Key Benefits for Crops',
        paragraphs: ['Applying Neem Cake Manure helps farmers:'],
        bullets: [
          'Improve nitrogen efficiency by slowing nitrification',
          'Protect roots from soil-borne pests and nematodes',
          'Increase earthworm and beneficial microbe populations',
          'Boost crop vigor, flowering, and harvest quality',
        ],
      },
    ],
    benefitsHeading: 'Benefits of Neem Cake Manure',
    numberedBenefits: [
      {
        title: '1. Natural Pest Suppression',
        description:
          'Bioactive limonoids help reduce root-knot nematodes and soil grubs.',
      },
      {
        title: '2. Slow-Release Nutrition',
        description:
          'Provides steady organic nitrogen, phosphorus, and potassium throughout the crop cycle.',
      },
      {
        title: '3. Soil Conditioning',
        description:
          'Improves soil porosity and organic carbon content naturally.',
      },
      {
        title: '4. Safe for All Crops',
        description:
          'Ideal for wheat, mustard, vegetables, orchards, and kitchen gardens.',
      },
    ],
    comparisonHeading: 'Neem Cake vs Chemical Pesticides',
    comparisonColTitle: 'Neem Cake Manure',
    comparisonRows: [
      {
        feature: 'Nutrient Source',
        organicValue: '100% Plant-based organic',
        chemicalValue: 'Synthetic chemicals',
      },
      {
        feature: 'Soil Health',
        organicValue: 'Enhances microbial life',
        chemicalValue: 'Harms beneficial microbes',
      },
      {
        feature: 'Residue Safety',
        organicValue: 'Zero toxic residue',
        chemicalValue: 'Chemical residue risk',
      },
      {
        feature: 'Sustainability',
        organicValue: 'Excellent',
        chemicalValue: 'Limited',
      },
    ],
    closingHeading: 'Role of Neem Cake in Sustainable Agriculture',
    closingText:
      'Proper application rates based on crop and soil type ensure healthier roots, reduced chemical dependency, and stronger harvests.',
  },
  {
    id: 'psb-phosphorus-crop-growth',
    title:
      'Phosphate Solubilizing Bacteria (PSB): A Natural Solution for Better Phosphorus Availability and Crop Growth',
    date: 'May 12, 2026',
    author: 'Dr Kamakshi Tomar',
    categories: ['Bio-Fertilizers', 'Liquid Bio-Fertilizers'],
    excerpt:
      'Phosphorus is essential for strong root development and early crop vigor, yet much of soil phosphorus remains locked in insoluble forms. Phosphate Solubilizing Bacteria (PSB) naturally unlock bound phosphorus for healthier harvests.',
    content:
      'Phosphate Solubilizing Bacteria (PSB) unlock fixed soil phosphorus naturally.',
    imageKey: 'psb',
    introParagraphs: [
      'Phosphorus is one of the primary macronutrients required for root growth, energy transfer, and flowering. However, a large fraction of soil phosphorus gets locked in insoluble calcium or iron forms.',
      'Phosphate Solubilizing Bacteria (PSB) are beneficial microorganisms that convert insoluble soil phosphates into plant-available nutrients—making them a cornerstone of Terrabotanics’ regenerative soil programs.',
    ],
    sections: [
      {
        heading: 'How PSB Works in Soil',
        paragraphs: [
          'PSB strains colonize the plant rhizosphere and secrete gentle organic acids that dissolve bound mineral phosphates, making phosphorus immediately accessible to plant roots.',
        ],
        boldTakeaway:
          'PSB unlocks existing soil phosphorus naturally without extra chemical phosphate.',
      },
    ],
    benefitsHeading: 'Benefits of PSB Bio-Fertilizer',
    numberedBenefits: [
      {
        title: '1. Stronger Root Systems',
        description:
          'Available phosphorus accelerates early root branching and nutrient uptake.',
      },
      {
        title: '2. Higher Fertilizer Efficiency',
        description:
          'Pairs synergistically with Terrabotanics PROM and Vermicompost.',
      },
      {
        title: '3. Eco-Friendly & Residue-Free',
        description:
          'Completely safe for soil flora, groundwater, and farmers.',
      },
      {
        title: '4. Better Flowering & Yield',
        description:
          'Supports uniform grain filling, fruit set, and harvest quality.',
      },
    ],
    closingHeading: 'Integrating PSB with Organic Manures',
    closingText:
      'Combining PSB with rich organic matter like Vermicompost or City Compost gives beneficial bacteria the carbon energy they need to thrive in Rajasthan soils.',
  },
];

export const BLOG_CATEGORIES = [
  { name: 'Bio-Fertilizers', count: 4 },
  { name: 'Liquid Bio-Fertilizers', count: 8 },
  { name: 'Organic Fertilizer', count: 8 },
  { name: 'Organic Manures (Bags)', count: 7 },
];

export const BLOG_ARCHIVES = ['May 2026', 'April 2022', 'January 2022'];

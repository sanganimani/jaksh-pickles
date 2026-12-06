export type HeatLevel = 'mild' | 'medium' | 'fiery';

export type PageView = 'home' | 'story';

export interface PickleSku {
  id: string;
  sku: string;
  name: string;
  heat: HeatLevel;
  heatLabel: 'Mild' | 'Medium' | 'Fiery';
  description: string;
  packSummary: string;
  caseTiHi: string;
  leadTime: string;
  certification: string;
  imageUrl: string;
  imageAlt: string;
}

export interface PackFormat {
  id: string;
  code: string;
  moqLabel: string;
  title: string;
  description: string;
  specs: string[];
  buttonLabel: string;
  selectValue: string;
}

export interface CraftStep {
  stepNumber: string;
  icon: string;
  title: string;
  description: string;
}

export const HERO_IMAGE = {
  url: 'https://lh3.googleusercontent.com/aida/ALJJyrBFX_fUlStWIpCmvS-QTSEeSwFOOXB7wYITtgLIPCDQmJaoWZhrBkK7vBrK8bFTSeCQnZawy-CUOoxJxvPd4QfNuj8Z_tKeWsDeNaGCcSrq1cwwi4RGZk5zQNjX8YRm9Ypb44OiDbyvbPA8XKgbd4lyeezXpgqYRJKW0gBnpkVzMJp5cOy6RjFtaU8tB-ZwOII7DW0GqBjFWKFkSuZ1nnEEQxyynEpV9b8g1JolQSi8tw3xveUze09Sdu4UyQ',
  alt: 'Traditional Jaksh Pickles glass jars on a woven village mat with dried red chilies, mustard seeds, and raw mangoes',
};

export const STORY_IMAGES = {
  courtyardDrying: {
    url: 'https://lh3.googleusercontent.com/aida/ALJJyrAzRPdYp8SwBZJbIgp2ou7uBd_Ldh19aS8BsjIjQ1-_upe85RNFcxnY7fAeXTBmEuBAGN7APO9mj1L-Sd7Quw6eBIIYvlG8nYyPoRgSH6LkXOYThMv44p-F-Ik0WSdY9zLQ7Vvik_f-JAh8rMgPN_wpHXRdgJrioRl_5sJeSOQbD3IMSHOcBKlZPPVT-k5CuNFNR5a-JRRL0GqUWrQYftfUoYLGPiCRG9WQnPEyg43Pt1QhJ9SETxF3hJ-h_TKu0F_CHA',
    alt: 'Ceramic barnali pots and glass jars covered in muslin cloth sun-curing in an Unjha village courtyard',
  },
  spiceGrinding: {
    url: 'https://lh3.googleusercontent.com/aida/ALJJyrDh_qUupTe6aS6ubB8f9KeM4b4LL_JWy_3L-QE18aHouod-tSK68XuxSKu21hNF0e6YIbqJEPu3TtySd4BWVDruiKJ_tkXFipDlF8i-XDqyi38Yb1ZHMwwCTD0DeEkUH_T7WjoPsQRFAHI_icH4yqL8_JbcJAMW33bPiCBmQXReu05CBZFf0HWf3sqSly7pWo_1mRnccgRZFRSCVD76xvYI62Qtccflk-DmMjE552KqQvYiGQrOKIRiG8NpEbp-X9_V',
    alt: 'Whole mustard seeds, turmeric, and red chilies ground on a traditional stone sil-batta',
  },
  foundersKitchen: {
    url: 'https://lh3.googleusercontent.com/aida/ALJJyrAl2pjqBjAbf6xWUgUMbS8Skv75NopsjSrmlbxtndALfhXHw9IbNkV_O3NeN-4oajsfneMEyXWACEsO3sm7AWSnpbjsn7mhV8jkvzoKOE_KdHRFBE2O-zjjAKo8zAG5-Or-7Trm1hn6ufh-AENdHsB4_UCsbzBAlIlMsYkw5NpEN81ftpNpalueA9zejVkliEpXGHOypZvvLLtl0JDj1roFHl-jkfd8crgeyF-gQ7rYx70NtFzVTyob-eRZDMi3F9_GmNw',
    alt: 'Village artisans inspecting sealed Jaksh glass pickle jars on a wooden packing table',
  },
};

export const PICKLE_SKUS: PickleSku[] = [
  {
    id: 'jp-101',
    sku: 'JP-101',
    name: 'Kairi Mango Achaar',
    heat: 'medium',
    heatLabel: 'Medium',
    description:
      'Sun-dried Rajapuri raw mango in cold-pressed mustard oil with cracked methi and saunf.',
    packSummary: '12 OZ JAR · 20 KG',
    caseTiHi: '12 × 5 (60/plt)',
    leadTime: '3 Days',
    certification: 'FSSAI · 100% Vegetarian',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrDrDZPBbqoGEpo-UTzIIgCJxBPrt-T9vhtS2qfpZyoHfU3UbyfOWLcTT_rIxkCuxTRUaCott4IrkFPNb8YvMghHAveeqzDLyubR5uUCaMQL2Fxtj603k969m0hoYSNr8PpyGG1B-3AwqPkn7hYos6hnr1z4m73dGmqd-sW8isXGpOgG1ShTjp7UGc1L1aA3y8aKYm4v1RgpkUseVFoEM_V0MP9EDaLfOJJDpLbA_mv-FZ9LYK0Mm2AGUk6rWVncBg',
    imageAlt: 'Jaksh glass jar of Kairi Mango Achaar on terracotta tile',
  },
  {
    id: 'jp-102',
    sku: 'JP-102',
    name: 'Nimbu & Kashmiri Mirch',
    heat: 'fiery',
    heatLabel: 'Fiery',
    description:
      'Courtyard-cured kagzi lime wedges folded with hand-pounded red chili and roasted ajwain.',
    packSummary: '12 OZ JAR · 20 KG',
    caseTiHi: '12 × 5 (60/plt)',
    leadTime: '3 Days',
    certification: 'FSSAI · No Vinegar',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrBmfEzwWfGC4UyR6x_hUYNmZ9W3scsei_5G4F7GNUxFejGKklxlcwqtwbH28DRAy4pD4xP14r5Hh1M2LGLX0OyXS8EAtmcfvgumuTTZ_uf5x8YoGtGeeV0fKqvJqA4GvQdJHzwvsuPkNb6p5IWXYS4IfVKZzSVXQf3qoIOuUG4_6po1cQ1twAx2E3m-0aGLLphcX8IBQQ0OSAkDupeA6-IoIWhMvnlvet1WAlK01B0pMOq3swT1g_tmzxG1URE',
    imageAlt: 'Jaksh glass jar of Nimbu and Kashmiri Mirch achaar',
  },
  {
    id: 'jp-103',
    sku: 'JP-103',
    name: 'Lahsun & Methi Achaar',
    heat: 'medium',
    heatLabel: 'Medium',
    description:
      'Whole peeled garlic cloves slow-cured in tamarind, haldi, and toasted black mustard.',
    packSummary: '12 OZ JAR · 20 KG',
    caseTiHi: '12 × 5 (60/plt)',
    leadTime: '4 Days',
    certification: 'FSSAI · Cold-Pressed Oil',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrCoIW-dw8OixIVGHbO6qUxyLAUyay_McnpjOz2HebuMLCT1ilAwPGU2M2Gju_FK5v5Qu_dwX5Zp3JYAjOewYQrpMtuh2TRzY_x8nnFE9JWJQu9ICPswrodfEafpxCLOfedkVvaZ2zMlJAzwf-uHnekKZ4u7I1ObX7JYc0H2l5RbDMprHljOE8eGUuDYilp_82gfuBAwXekkcP0IHVz2Ue41RhLj3T8SoKWMTogCOnhK3oX0nb91vkDhGxHv0PYMgg',
    imageAlt: 'Jaksh glass jar of Lahsun and Methi Achaar on woven bamboo mat',
  },
  {
    id: 'jp-104',
    sku: 'JP-104',
    name: 'Gajar-Gobhi Shalgam',
    heat: 'mild',
    heatLabel: 'Mild',
    description:
      'Crisp winter carrot, cauliflower, and turnip medley in spiced jaggery-vinegar brine.',
    packSummary: '12 OZ JAR · 20 KG',
    caseTiHi: '12 × 5 (60/plt)',
    leadTime: '3 Days',
    certification: 'FSSAI · Jaggery Brine',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrDDu2KKX1dUkcQTA_rbVrovKmt4Sd25F0stJ92a4yMMWAD2KT83RyjQhnxThsSo2mEyLZrUENnaMroamwvH9bvXjRt_LJMdnIRDhhfGPJBbRGLUBWXjBfFf_sY2ZAqXG1Y6bu7sXZbarMMPpMkvbLZzOogeKPdWzkVHfwg30h68_SUzUKJYX4HBi550Fv3BHh4uzO0tHQF5puIJJw2Jnetqt421TiUtTmtgF_2m2o7J2ejb4PHYmHjcVPmYVtTH',
    imageAlt: 'Jaksh glass jar of Gajar-Gobhi Shalgam winter pickle',
  },
];

export const PACK_FORMATS: PackFormat[] = [
  {
    id: 'retail-case',
    code: '12 × 12 OZ JAKSH JARS',
    moqLabel: 'MOQ 5 CASES',
    title: 'Retail Jar Case Pack',
    description:
      'Shelf-ready glass jars stamped with the Jaksh village seal, batch date, and scannable barcodes for specialty grocers and regional supermarkets.',
    specs: [
      'Case weight: 7.2 kg · 60 cases per pallet',
      'Tamper-evident brass-tone twist lids',
    ],
    buttonLabel: 'Quote Retail Case Pack',
    selectValue: 'Retail Cases (12 × 12 oz)',
  },
  {
    id: 'foodservice-pail',
    code: '20 KG FOODSERVICE PAIL',
    moqLabel: 'MOQ 2 PAILS',
    title: 'Bulk Kitchen Barnali Pail',
    description:
      'Heavy-duty, food-grade resealable pails engineered for thali restaurants, catering kitchens, highway dhabas, and hotel buffets.',
    specs: [
      'Net weight: 20 kg · 36 pails per pallet',
      'Custom spice & oil ratio at 10+ pails',
    ],
    buttonLabel: 'Quote Bulk Kitchen Pails',
    selectValue: 'Bulk Kitchen Pails (20 kg)',
  },
];

export const CRAFT_STEPS: CraftStep[] = [
  {
    stepNumber: 'STEP 01',
    icon: 'agriculture',
    title: 'Dawn Orchard Harvest',
    description:
      'Firm Rajapuri mangoes and kagzi limes are hand-picked before sunrise, washed in well water, and hand-cut with traditional sarotas.',
  },
  {
    stepNumber: 'STEP 02',
    icon: 'wb_sunny',
    title: 'Courtyard Sun-Curing',
    description:
      'Salted fruit rests in glazed ceramic barnalis under breathable cotton muslin for 14 days of natural Gujarat sunshine.',
  },
  {
    stepNumber: 'STEP 03',
    icon: 'grain',
    title: 'Stone-Ground Masala',
    description:
      'Unjha fennel, fenugreek, and Kashmiri chilies are sun-roasted and coarsely pounded so every spoonful keeps texture and aroma.',
  },
  {
    stepNumber: 'STEP 04',
    icon: 'verified',
    title: 'Kachchi Ghani Seal',
    description:
      'Warm cold-pressed mustard oil locks in natural acidity—giving every Jaksh jar an 18-month shelf life with zero synthetic preservatives.',
  },
];

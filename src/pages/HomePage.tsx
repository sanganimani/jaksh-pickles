import { FormEvent, useState } from 'react';
import {
  HERO_IMAGE,
  HeatLevel,
  PACK_FORMATS,
  PICKLE_SKUS,
} from '../data/pickles';
import { ResilientImage } from '../components/ResilientImage';

interface HomePageProps {
  packFormat: string;
  onPackFormatChange: (value: string) => void;
  orderNotes: string;
  onOrderNotesChange: (value: string) => void;
  onSelectSku: (skuLabel: string) => void;
  onSelectFormat: (formatValue: string) => void;
  onScrollToSection: (sectionId: string) => void;
}

const HEAT_FILTERS: Array<{ id: 'all' | HeatLevel; label: string }> = [
  { id: 'all', label: 'All Recipes' },
  { id: 'mild', label: 'Mild' },
  { id: 'medium', label: 'Medium' },
  { id: 'fiery', label: 'Fiery' },
];

export function HomePage({
  packFormat,
  onPackFormatChange,
  orderNotes,
  onOrderNotesChange,
  onSelectSku,
  onSelectFormat,
  onScrollToSection,
}: HomePageProps) {
  const [heatFilter, setHeatFilter] = useState<'all' | HeatLevel>('all');
  const [bizName, setBizName] = useState('');
  const [buyerEmail, setBuyerEmail] = useState('');
  const [accountType, setAccountType] = useState('Specialty Grocer');
  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null);

  const visibleSkus =
    heatFilter === 'all'
      ? PICKLE_SKUS
      : PICKLE_SKUS.filter((item) => item.heat === heatFilter);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const business = bizName.trim() || 'your team';
    const format = packFormat || 'wholesale order';
    setSubmittedMessage(
      `Namaste ${business}. We logged your ${format} inquiry and will send tiered GST pricing within 1 business day.`
    );
  };

  const getHeatBadgeClasses = (heat: HeatLevel) => {
    if (heat === 'fiery') {
      return 'bg-light-primary text-light-on-primary';
    }
    if (heat === 'medium') {
      return 'bg-light-secondary-container text-light-on-secondary-container';
    }
    return 'bg-light-surface-variant text-light-on-surface';
  };

  return (
    <>
      {/* Split Hero Section */}
      <section className="border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-5 lg:px-12 py-12 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 flex flex-col gap-6">
            <div className="inline-flex items-center gap-2 self-start px-3 py-1.5 rounded-sm border border-light-outline-variant bg-light-surface-container-low">
              <span
                className="material-symbols-outlined text-label-md text-light-primary"
                aria-hidden="true"
              >
                wb_sunny
              </span>
              <span className="font-mono text-mono-sm text-light-on-surface-variant">
                SUN-CURED IN UNJHA, GUJARAT · TRADE &amp; EXPORT
              </span>
            </div>

            <h1 className="font-headline text-display-lg-mobile lg:text-display-lg text-light-on-surface text-balance">
              Village courtyard achaar, packed in Jaksh jars for trade.
            </h1>

            <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
              Hand-cut mangoes, kagzi limes, and whole garlic slow-cured under the
              village sun in cold-pressed kachchi ghani mustard oil. Supplied in
              12 oz Jaksh retail cases and 20 kg kitchen pails for grocers, kirana
              chains, and restaurant kitchens.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={() => onScrollToSection('wholesale-form')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors cursor-pointer whitespace-nowrap"
              >
                <span className="font-body text-label-lg">
                  Request Wholesale Quote
                </span>
              </button>
              <button
                type="button"
                onClick={() => onScrollToSection('catalog')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container-low focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors cursor-pointer whitespace-nowrap"
              >
                <span className="font-body text-label-lg">
                  Explore Achaar Catalog
                </span>
              </button>
            </div>

            {/* Trade Metrics Strip */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-light-outline-variant">
              <div className="flex flex-col gap-1">
                <span className="font-mono text-mono-md text-light-primary tabular-nums">
                  MOQ 5 CASES
                </span>
                <span className="font-body text-label-sm text-light-on-surface-variant">
                  Assorted village recipes
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-mono text-mono-md text-light-primary tabular-nums">
                  18 MONTHS
                </span>
                <span className="font-body text-label-sm text-light-on-surface-variant">
                  Sun-cured shelf life
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-mono text-mono-md text-light-primary tabular-nums">
                  3–5 DAYS
                </span>
                <span className="font-body text-label-sm text-light-on-surface-variant">
                  Pan-India &amp; export dispatch
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded border-2 border-light-outline-variant bg-light-surface-container-lowest p-3 flex flex-col gap-3">
              <ResilientImage
                src={HERO_IMAGE.url}
                alt={HERO_IMAGE.alt}
                className="w-full aspect-[4/3] object-cover rounded-sm"
              />
              <div className="flex flex-wrap items-center justify-between gap-2 px-1">
                <span className="font-mono text-mono-sm text-light-on-surface-variant">
                  KACHCHI GHANI MUSTARD OIL
                </span>
                <span className="font-mono text-mono-sm text-light-secondary">
                  HAND-POUNDED WHOLE SPICES
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Flavor Catalog Strip */}
      <section
        id="catalog"
        className="border-b border-light-outline-variant bg-light-surface-container-low"
      >
        <div className="max-w-7xl mx-auto px-5 lg:px-12 py-16 flex flex-col gap-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="flex flex-col gap-2 max-w-2xl">
              <span className="font-mono text-mono-sm text-light-primary">
                VILLAGE PANTRY LINEUP
              </span>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface text-balance">
                Four courtyard recipes in signature Jaksh jars.
              </h2>
            </div>

            {/* Heat Filter Chips */}
            <div
              role="group"
              aria-label="Filter recipes by heat level"
              className="flex flex-wrap items-center gap-2"
            >
              {HEAT_FILTERS.map((filter) => {
                const isActive = heatFilter === filter.id;
                return (
                  <button
                    key={filter.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setHeatFilter(filter.id)}
                    className={`px-4 py-2 rounded-full border transition-colors cursor-pointer whitespace-nowrap ${
                      isActive
                        ? 'border-light-primary bg-light-primary text-light-on-primary'
                        : 'border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:border-light-primary'
                    }`}
                  >
                    <span className="font-body text-label-md">{filter.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {visibleSkus.map((item) => {
              const quoteEntry = `${item.name} (${item.sku})`;
              const isAdded = orderNotes.includes(quoteEntry);

              return (
                <article
                  key={item.id}
                  className="rounded border border-light-outline-variant bg-light-surface-container-lowest p-5 flex flex-col justify-between gap-4 h-full"
                >
                  <div className="flex flex-col gap-4">
                    <ResilientImage
                      src={item.imageUrl}
                      alt={item.imageAlt}
                      className="w-full aspect-[4/3] object-cover rounded-sm border border-light-outline-variant"
                    />
                    <header className="flex flex-col gap-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                          SKU {item.sku}
                        </span>
                        <span
                          className={`px-2 py-0.5 rounded-sm font-body text-label-sm ${getHeatBadgeClasses(
                            item.heat
                          )}`}
                        >
                          {item.heatLabel}
                        </span>
                      </div>
                      <h3 className="font-body text-title-md text-light-on-surface">
                        {item.name}
                      </h3>
                    </header>
                    <p className="font-body text-body-md text-light-on-surface-variant">
                      {item.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-light-outline-variant flex items-center justify-between gap-2">
                    <span className="font-mono text-mono-sm text-light-secondary">
                      {item.packSummary}
                    </span>
                    <button
                      type="button"
                      onClick={() => onSelectSku(quoteEntry)}
                      className="inline-flex items-center gap-1 text-light-primary hover:underline cursor-pointer whitespace-nowrap"
                    >
                      <span className="font-body text-label-md">
                        {isAdded ? 'Added to Quote' : 'Add to Quote'}
                      </span>
                      <span
                        className="material-symbols-outlined text-label-lg"
                        aria-hidden="true"
                      >
                        {isAdded ? 'check_circle' : 'arrow_forward'}
                      </span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Pack Size & MOQ Breakdown */}
      <section id="formats" className="border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-5 lg:px-12 py-16 flex flex-col gap-10">
          <div className="flex flex-col gap-2 max-w-2xl">
            <span className="font-mono text-mono-sm text-light-primary">
              PACK FORMATS &amp; MINIMUMS
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface text-balance">
              Packed for village grocers, supermarkets, and dhabas.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
            {PACK_FORMATS.map((format) => (
              <article
                key={format.id}
                className="rounded border border-light-outline-variant bg-light-surface-container-lowest p-7 flex flex-col justify-between gap-6 h-full"
              >
                <div className="flex flex-col gap-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-mono-md text-light-secondary tabular-nums">
                      {format.code}
                    </span>
                    <span className="shrink-0 px-2.5 py-1 rounded-sm bg-light-surface-container-low border border-light-outline-variant font-mono text-mono-sm text-light-on-surface">
                      {format.moqLabel}
                    </span>
                  </div>
                  <h3 className="font-headline text-headline-md text-light-on-surface">
                    {format.title}
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    {format.description}
                  </p>
                  <ul className="flex flex-col gap-2 pt-2 border-t border-light-outline-variant">
                    {format.specs.map((spec) => (
                      <li key={spec} className="flex items-center gap-2">
                        <span
                          className="material-symbols-outlined text-title-md text-light-secondary"
                          aria-hidden="true"
                        >
                          check_circle
                        </span>
                        <span className="font-body text-body-md text-light-on-surface">
                          {spec}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
                <footer>
                  <button
                    type="button"
                    onClick={() => onSelectFormat(format.selectValue)}
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container-low focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors cursor-pointer"
                  >
                    <span className="font-body text-label-lg">
                      {format.buttonLabel}
                    </span>
                  </button>
                </footer>
              </article>
            ))}
          </div>

          {/* Trade Specs Table */}
          <div
            id="specs"
            className="rounded border border-light-outline-variant bg-light-surface-container-lowest overflow-x-auto"
          >
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-light-outline-variant bg-light-surface-container-low">
                  <th className="px-5 py-3.5 font-mono text-mono-sm text-light-on-surface-variant">
                    SKU
                  </th>
                  <th className="px-5 py-3.5 font-mono text-mono-sm text-light-on-surface-variant">
                    RECIPE
                  </th>
                  <th className="px-5 py-3.5 font-mono text-mono-sm text-light-on-surface-variant">
                    HEAT
                  </th>
                  <th className="px-5 py-3.5 font-mono text-mono-sm text-light-on-surface-variant">
                    CASE TI × HI
                  </th>
                  <th className="px-5 py-3.5 font-mono text-mono-sm text-light-on-surface-variant">
                    LEAD TIME
                  </th>
                  <th className="px-5 py-3.5 font-mono text-mono-sm text-light-on-surface-variant">
                    CERTIFICATION
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-light-outline-variant">
                {PICKLE_SKUS.map((item) => (
                  <tr key={item.id}>
                    <td className="px-5 py-3.5 font-mono text-mono-md text-light-on-surface tabular-nums whitespace-nowrap">
                      {item.sku}
                    </td>
                    <td className="px-5 py-3.5 font-body text-body-md text-light-on-surface whitespace-nowrap">
                      {item.name}
                    </td>
                    <td
                      className={`px-5 py-3.5 font-body text-body-md whitespace-nowrap ${
                        item.heat === 'fiery'
                          ? 'text-light-primary'
                          : 'text-light-on-surface-variant'
                      }`}
                    >
                      {item.heatLabel}
                    </td>
                    <td className="px-5 py-3.5 font-mono text-mono-md text-light-on-surface-variant tabular-nums whitespace-nowrap">
                      {item.caseTiHi}
                    </td>
                    <td className="px-5 py-3.5 font-mono text-mono-md text-light-on-surface-variant tabular-nums whitespace-nowrap">
                      {item.leadTime}
                    </td>
                    <td className="px-5 py-3.5 font-body text-body-md text-light-on-surface-variant whitespace-nowrap">
                      {item.certification}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Inline Bulk Inquiry Form */}
      <section id="wholesale-form" className="bg-light-surface-container-low">
        <div className="max-w-7xl mx-auto px-5 lg:px-12 py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5 flex flex-col gap-6">
            <span className="font-mono text-mono-sm text-light-primary">
              WHOLESALE &amp; SAMPLE REQUEST
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface text-balance">
              Order Jaksh wholesale cases or a tasting box.
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
              Share your store, kirana, or kitchen details and our Unjha trade
              desk will send tiered GST pricing, transport quotes, and sample
              dispatch within 1 business day.
            </p>

            <div className="rounded border border-light-outline-variant bg-light-surface-container-lowest p-5 flex flex-col gap-3">
              <div className="flex items-center gap-2.5">
                <span
                  className="material-symbols-outlined text-title-lg text-light-primary"
                  aria-hidden="true"
                >
                  inventory_2
                </span>
                <h3 className="font-body text-title-md text-light-on-surface">
                  Complimentary 4-Jar Village Tasting Box
                </h3>
              </div>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Verified grocery buyers and restaurant chefs receive four 200 g
                Jaksh glass jars shipped free before placing a bulk case or pail
                order.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <form
              id="quote-form"
              onSubmit={handleSubmit}
              className="rounded border border-light-outline-variant bg-light-surface-container-lowest p-6 lg:p-8 flex flex-col gap-6"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* Business Name */}
                <label className="flex flex-col gap-1.5">
                  <span className="font-body text-label-md text-light-on-surface">
                    Store, mart, or kitchen name
                  </span>
                  <input
                    id="biz-name"
                    type="text"
                    required
                    value={bizName}
                    onChange={(e) => setBizName(e.target.value)}
                    placeholder="e.g. Patel Kirana & Spices"
                    className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest px-3.5 py-2.5 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                  />
                </label>

                {/* Buyer Email */}
                <label className="flex flex-col gap-1.5">
                  <span className="font-body text-label-md text-light-on-surface">
                    Buyer email
                  </span>
                  <div className="relative flex items-center">
                    <span
                      aria-hidden="true"
                      className="material-symbols-outlined text-title-md text-light-on-surface-variant absolute left-3.5 pointer-events-none"
                    >
                      mail
                    </span>
                    <input
                      id="buyer-email"
                      type="email"
                      required
                      value={buyerEmail}
                      onChange={(e) => setBuyerEmail(e.target.value)}
                      placeholder="buying@patelkirana.in"
                      inputMode="email"
                      className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest pl-10 pr-3.5 py-2.5 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                    />
                  </div>
                </label>

                {/* Business Type */}
                <label className="flex flex-col gap-1.5">
                  <span className="font-body text-label-md text-light-on-surface">
                    Account type
                  </span>
                  <select
                    id="account-type"
                    value={accountType}
                    onChange={(e) => setAccountType(e.target.value)}
                    className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest px-3.5 py-2.5 font-body text-body-md text-light-on-surface focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                  >
                    <option value="Specialty Grocer">
                      Kirana / Specialty Grocer
                    </option>
                    <option value="Restaurant or Dhaba">
                      Restaurant, Thali or Dhaba
                    </option>
                    <option value="Wholesale Distributor">
                      Regional Distributor
                    </option>
                    <option value="Export Buyer">Export / Overseas Buyer</option>
                  </select>
                </label>

                {/* Pack Format */}
                <label className="flex flex-col gap-1.5">
                  <span className="font-body text-label-md text-light-on-surface">
                    Preferred pack format
                  </span>
                  <select
                    id="pack-format"
                    value={packFormat}
                    onChange={(e) => onPackFormatChange(e.target.value)}
                    className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest px-3.5 py-2.5 font-body text-body-md text-light-on-surface focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                  >
                    <option value="Retail Cases (12 × 12 oz)">
                      Retail Cases (12 × 12 oz)
                    </option>
                    <option value="Bulk Kitchen Pails (20 kg)">
                      Bulk Kitchen Pails (20 kg)
                    </option>
                    <option value="Mixed Cases & Pails">
                      Mixed Cases &amp; Pails
                    </option>
                    <option value="Buyer Sample Kit">
                      Village Tasting Box (4 × 200 g)
                    </option>
                  </select>
                </label>
              </div>

              {/* Notes / Selected SKUs */}
              <label className="flex flex-col gap-1.5">
                <span className="font-body text-label-md text-light-on-surface">
                  Recipes &amp; estimated opening volume
                </span>
                <textarea
                  id="order-notes"
                  rows={3}
                  value={orderNotes}
                  onChange={(e) => onOrderNotesChange(e.target.value)}
                  placeholder="e.g. 10 cases Kairi Mango Achaar, 5 cases Nimbu & Kashmiri Mirch..."
                  className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest px-3.5 py-2.5 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                />
              </label>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                <span className="font-body text-label-sm text-light-on-surface-variant">
                  Trade desk replies within 1 business day.
                </span>
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span className="font-body text-label-lg">
                    Request Wholesale Quote
                  </span>
                </button>
              </div>

              {submittedMessage && (
                <div
                  className="rounded border border-light-secondary bg-light-surface-container-low p-4 flex items-start gap-3"
                  role="status"
                >
                  <span
                    className="material-symbols-outlined text-title-lg text-light-secondary shrink-0"
                    aria-hidden="true"
                  >
                    check_circle
                  </span>
                  <div className="flex flex-col gap-1">
                    <span className="font-body text-title-md text-light-on-surface">
                      Wholesale request received
                    </span>
                    <span className="font-body text-body-md text-light-on-surface-variant">
                      {submittedMessage}
                    </span>
                  </div>
                </div>
              )}
            </form>
          </div>
        </div>
      </section>
    </>
  );
}

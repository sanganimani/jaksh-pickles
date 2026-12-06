import { CRAFT_STEPS, PageView, STORY_IMAGES } from '../data/pickles';
import { ResilientImage } from '../components/ResilientImage';

interface StoryPageProps {
  onNavigate: (page: PageView, sectionId?: string) => void;
  onRequestTastingBox: () => void;
}

export function StoryPage({ onNavigate, onRequestTastingBox }: StoryPageProps) {
  return (
    <>
      {/* Heritage Hero */}
      <section className="border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-5 lg:px-12 py-12 lg:py-16 flex flex-col gap-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7 flex flex-col gap-4">
              <div className="inline-flex items-center gap-2 self-start px-3 py-1.5 rounded-sm border border-light-outline-variant bg-light-surface-container-low">
                <span
                  className="material-symbols-outlined text-label-md text-light-primary"
                  aria-hidden="true"
                >
                  foundation
                </span>
                <span className="font-mono text-mono-sm text-light-on-surface-variant">
                  EST. 1994 · UNJHA COURTYARD HERITAGE
                </span>
              </div>
              <h1 className="font-headline text-display-lg-mobile lg:text-display-lg text-light-on-surface text-balance">
                Born in an Unjha courtyard, cured by the Gujarat sun.
              </h1>
            </div>

            <div className="lg:col-span-5 flex flex-col gap-4">
              <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
                What started as grandmother Savita Patel’s seasonal barnali jars
                for neighboring families now supplies grocers and kitchens across
                India—without ever leaving the courtyard sun-curing rhythm.
              </p>
              <div className="flex flex-wrap items-center gap-6 pt-2 border-t border-light-outline-variant">
                <div className="flex flex-col">
                  <span className="font-mono text-mono-md text-light-primary tabular-nums">
                    30+ YEARS
                  </span>
                  <span className="font-body text-label-sm text-light-on-surface-variant">
                    Family recipe lineage
                  </span>
                </div>
                <div className="flex flex-col">
                  <span className="font-mono text-mono-md text-light-primary tabular-nums">
                    42 ARTISANS
                  </span>
                  <span className="font-body text-label-sm text-light-on-surface-variant">
                    Village women’s collective
                  </span>
                </div>
                <div className="flex flex-col">
                  <span className="font-mono text-mono-md text-light-primary tabular-nums">
                    14 DAYS
                  </span>
                  <span className="font-body text-label-sm text-light-on-surface-variant">
                    Natural rooftop dhoop
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded border-2 border-light-outline-variant bg-light-surface-container-lowest p-3 flex flex-col gap-3">
            <ResilientImage
              src={STORY_IMAGES.courtyardDrying.url}
              alt={STORY_IMAGES.courtyardDrying.alt}
              className="w-full aspect-[16/9] max-h-[480px] object-cover rounded-sm"
            />
            <div className="flex flex-wrap items-center justify-between gap-2 px-1">
              <span className="font-mono text-mono-sm text-light-on-surface-variant">
                MORNING DHOOP · TERRACOTTA COURTYARD, UNJHA
              </span>
              <span className="font-mono text-mono-sm text-light-secondary">
                MUSLIN-COVERED BARNALI MATURATION
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Four-Step Village Craft Process */}
      <section className="border-b border-light-outline-variant bg-light-surface-container-low">
        <div className="max-w-7xl mx-auto px-5 lg:px-12 py-16 flex flex-col gap-10">
          <div className="flex flex-col gap-2 max-w-2xl">
            <span className="font-mono text-mono-sm text-light-primary">
              FROM ORCHARD TO JAKSH JAR
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface text-balance">
              How every batch is crafted in the village.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {CRAFT_STEPS.map((step) => (
              <article
                key={step.stepNumber}
                className="rounded border border-light-outline-variant bg-light-surface-container-lowest p-6 flex flex-col gap-3 h-full"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-mono-md text-light-primary">
                    {step.stepNumber}
                  </span>
                  <span
                    className="material-symbols-outlined text-title-lg text-light-secondary"
                    aria-hidden="true"
                  >
                    {step.icon}
                  </span>
                </div>
                <h3 className="font-body text-title-md text-light-on-surface">
                  {step.title}
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  {step.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Sourcing & Village Kitchen Split */}
      <section className="border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-5 lg:px-12 py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="rounded border border-light-outline-variant bg-light-surface-container-lowest p-2.5 flex flex-col gap-2">
              <ResilientImage
                src={STORY_IMAGES.spiceGrinding.url}
                alt={STORY_IMAGES.spiceGrinding.alt}
                className="w-full aspect-[4/3] object-cover rounded-sm"
              />
              <span className="font-mono text-mono-sm text-light-on-surface-variant px-1">
                STONE-POUNDED SPICE BLENDS
              </span>
            </div>
            <div className="rounded border border-light-outline-variant bg-light-surface-container-lowest p-2.5 flex flex-col gap-2">
              <ResilientImage
                src={STORY_IMAGES.foundersKitchen.url}
                alt={STORY_IMAGES.foundersKitchen.alt}
                className="w-full aspect-[4/3] object-cover rounded-sm"
              />
              <span className="font-mono text-mono-sm text-light-on-surface-variant px-1">
                FSSAI-CERTIFIED VILLAGE KITCHEN
              </span>
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col gap-6">
            <span className="font-mono text-mono-sm text-light-primary">
              ROOTED IN COMMUNITY
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface text-balance">
              Direct farm partnerships and clean commercial standards.
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
              Every jar of Jaksh Pickles supports 18 smallholder mango and spice
              farms around Mehsana and Unjha. Our women-led kitchen collective
              pairs heirloom recipes with batch-tested pH checks, tamper-evident
              glass sealing, and reliable pallet dispatch.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="rounded border border-light-outline-variant bg-light-surface-container-low p-4 flex flex-col gap-1">
                <span className="font-body text-title-md text-light-on-surface">
                  Zero Synthetic Vinegar
                </span>
                <span className="font-body text-body-md text-light-on-surface-variant">
                  Preserved naturally with sea salt, lime juice, and cold-pressed
                  mustard oil.
                </span>
              </div>
              <div className="rounded border border-light-outline-variant bg-light-surface-container-low p-4 flex flex-col gap-1">
                <span className="font-body text-title-md text-light-on-surface">
                  Batch-Coded Traceability
                </span>
                <span className="font-body text-body-md text-light-on-surface-variant">
                  Every retail case and 20 kg pail carries harvest origin and
                  cure-date lot codes.
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Wholesale Callout Banner */}
      <section className="bg-light-surface-container-low">
        <div className="max-w-7xl mx-auto px-5 lg:px-12 py-14 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex flex-col gap-2 max-w-2xl">
            <span className="font-mono text-mono-sm text-light-primary">
              TASTE THE COURTYARD BATCH
            </span>
            <h2 className="font-headline text-headline-md text-light-on-surface">
              Bring authentic Jaksh village achaar to your shelves or kitchen.
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <button
              type="button"
              onClick={onRequestTastingBox}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-colors whitespace-nowrap cursor-pointer"
            >
              <span className="font-body text-label-lg">
                Request Tasting Box
              </span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('home', 'catalog')}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container-low transition-colors whitespace-nowrap cursor-pointer"
            >
              <span className="font-body text-label-lg">
                Explore Achaar Catalog
              </span>
            </button>
          </div>
        </div>
      </section>
    </>
  );
}

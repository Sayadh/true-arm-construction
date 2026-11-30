<script setup lang="ts">
import { ArrowRight, Info } from 'lucide-vue-next'
import { priceGuides, priceDisclaimer, formatPrice, pricingPath } from '~/data/pricing'
import { enabledServices } from '~/data/services'
import { faqsByIds } from '~/data/faqs'
import { estimatePath } from '~/data/navigation'

const title = 'Painting & Remodeling Prices in Sacramento, CA'
const description =
  'Starting prices for painting, kitchen updates, room additions, flooring, wood fences, and small repairs in Sacramento, CA. Free written estimates.'
const path = pricingPath
const faqItems = faqsByIds(['price-what-charge', 'price-starting-meaning', 'price-wall-area', 'price-kitchen-update', 'price-flooring-labor', 'free-estimates'])

usePageSeo({ title, description, path })
useJsonLd([
  organizationSchema(),
  webPageSchema({ path, title, description }),
  pricingCatalogSchema(path),
  breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Pricing', path }]),
  faqSchema(faqItems)
])

// Services without a published starting price are listed as "priced by estimate" (useful links, no invented numbers)
const priced = new Set(priceGuides.flatMap((p) => p.services))
const byEstimate = enabledServices.filter((s) => !priced.has(s.slug))

const steps = [
  { title: 'On-site visit', text: 'We come to the property, look at the space, and take measurements.' },
  { title: 'Talk it through', text: 'We discuss what you want done, materials, and timing.' },
  { title: 'Written quote', text: 'You get a written quote with the scope and price, free of charge.' }
]
const factors = [
  'Size of the job: square footage, wall surface, or linear feet',
  'Materials and finishes you choose',
  'Condition of the existing surfaces, framing, or subfloor',
  'Access, height, and how much needs to be moved or protected',
  'Permits and inspections, where the work requires them'
]
</script>

<template>
  <div>
    <PageHeader
      :crumbs="[{ name: 'Pricing', path }]"
      title="Starting prices in Sacramento"
      lead="Know where your project starts before you call. Every price below is a starting point; your exact price comes in a free written estimate."
    />

    <!-- Price cards -->
    <section class="section" aria-labelledby="prices-heading">
      <div class="wrap">
        <h2 id="prices-heading" class="sr-only">Starting prices by service</h2>
        <ul class="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <li v-for="p in priceGuides" :key="p.id" v-reveal class="flex flex-col rounded-lg border border-stone-300 bg-white p-6 sm:p-7">
            <div class="flex items-start justify-between gap-3">
              <span class="flex h-12 w-12 items-center justify-center rounded-xl bg-ink/[0.05] text-ink"><AppIcon :name="p.icon" :size="24" /></span>
              <span v-if="p.qualifier" class="rounded-full bg-stone px-3 py-1 text-xs font-semibold text-ink">{{ p.qualifier }}</span>
            </div>
            <h3 class="mt-5 text-lg font-bold text-ink">{{ p.title }}</h3>
            <p class="mt-3 flex flex-wrap items-baseline gap-x-2">
              <span class="text-sm font-semibold text-muted">from</span>
              <span class="font-display text-[2.75rem] font-extrabold leading-none text-ink [font-stretch:80%]">{{ formatPrice(p.from) }}</span>
              <span class="text-[0.9375rem] font-semibold text-ink">{{ p.unit }}</span>
            </p>
            <p class="mt-4 flex-1 text-[0.9375rem] text-muted">{{ p.detail }}</p>
            <NuxtLink :to="p.href" class="group mt-6 inline-flex items-center gap-1.5 border-t border-stone-300 pt-4 text-sm font-semibold text-ink hover:text-bronze-dark">
              {{ p.id === 'painting' ? 'Painting services' : 'About this service' }}
              <ArrowRight :size="16" class="transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </NuxtLink>
          </li>
        </ul>
        <p class="mt-6 flex gap-3 rounded-md bg-stone-50 p-4 text-[0.9375rem] text-body">
          <Info :size="20" class="mt-0.5 shrink-0 text-bronze-dark" aria-hidden="true" />
          {{ priceDisclaimer }}
        </p>
      </div>
    </section>

    <!-- How estimates work + what affects price -->
    <section class="section bg-stone-50" aria-labelledby="estimate-heading">
      <div class="wrap grid gap-12 lg:grid-cols-12">
        <div class="lg:col-span-6">
          <h2 id="estimate-heading" class="text-h2">How your free estimate works</h2>
          <ol class="mt-8 space-y-6">
            <li v-for="(s, i) in steps" :key="s.title" class="flex gap-4">
              <span class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ink font-bold text-paper">{{ i + 1 }}</span>
              <div>
                <p class="font-bold text-ink">{{ s.title }}</p>
                <p class="mt-1 text-muted">{{ s.text }}</p>
              </div>
            </li>
          </ol>
          <div class="mt-8 flex flex-wrap gap-3">
            <AppButton :to="estimatePath" track="estimate_cta_click" track-label="pricing">Get a Free Estimate</AppButton>
            <AppButton to="/painting#quote" variant="outline" track="estimate_cta_click" track-label="pricing_painting">Painting estimate</AppButton>
          </div>
        </div>
        <div class="lg:col-span-5 lg:col-start-8">
          <h2 class="text-h3">What affects your price</h2>
          <ul class="mt-6 space-y-3">
            <li v-for="f in factors" :key="f" class="flex gap-3">
              <span class="mt-[0.7em] h-px w-3 shrink-0 bg-bronze" aria-hidden="true" />{{ f }}
            </li>
          </ul>
        </div>
      </div>
    </section>

    <!-- Priced by estimate -->
    <section v-if="byEstimate.length" class="section" aria-labelledby="by-estimate-heading">
      <div class="wrap">
        <h2 id="by-estimate-heading" class="text-h2">Priced by estimate</h2>
        <p class="mt-4 max-w-2xl text-lead text-muted">These services vary too much from job to job for a single starting price. Each one gets a free, project-specific estimate.</p>
        <ul class="mt-8 flex flex-wrap gap-2">
          <li v-for="s in byEstimate" :key="s.slug">
            <NuxtLink :to="`/services/${s.slug}`" class="inline-flex min-h-[44px] items-center rounded-full border border-stone-300 px-4 text-[0.9375rem] font-semibold text-ink hover:border-ink">{{ s.name }}</NuxtLink>
          </li>
        </ul>
      </div>
    </section>

    <!-- FAQ -->
    <section v-if="faqItems.length" class="section bg-stone-50" aria-labelledby="pricing-faq-heading">
      <div class="wrap grid gap-10 lg:grid-cols-12">
        <h2 id="pricing-faq-heading" class="text-h2 lg:col-span-4">Pricing questions</h2>
        <div class="lg:col-span-8"><FaqAccordion :items="faqItems" /></div>
      </div>
    </section>

    <CtaBand />
  </div>
</template>

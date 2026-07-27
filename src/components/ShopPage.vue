<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useAuth } from '../composables/useAuth'
import { useStats } from '../composables/useStats'
import type { ProductItem, ProductsResponse } from '../types'

const products = ref<ProductItem[]>([])
const categories = ref<string[]>([
  'beauty',
  'fragrances',
  'furniture',
  'groceries',
  'home-decoration',
  'kitchen-accessories',
  'laptops',
  'mens-shirts',
  'mens-shoes'
])

const selectedCategory = ref<string>('')
const searchQuery = ref<string>('')
const loading = ref<boolean>(false)
const errorMessage = ref<string>('')

// Details modal state
const selectedProduct = ref<ProductItem | null>(null)
const installSuccessMessage = ref<string>('')

// Global composables
const { isLoggedIn, logout } = useAuth()
const { increaseStat } = useStats()

onMounted(() => {
  fetchProducts()
})

async function fetchProducts(category: string = '', search: string = '') {
  loading.value = true
  errorMessage.value = ''
  try {
    let url = 'https://dummyjson.com/products'
    if (search) {
      url = `https://dummyjson.com/products/search?q=${encodeURIComponent(search)}`
    } else if (category) {
      url = `https://dummyjson.com/products/category/${category}`
    }
    
    const res = await fetch(url)
    if (!res.ok) {
      throw new Error('Failed to fetch store data')
    }
    const data: ProductsResponse = await res.json()
    products.value = data.products
  } catch (err: any) {
    errorMessage.value = err.message || 'Error loading store'
  } finally {
    loading.value = false
  }
}

function selectCategory(cat: string) {
  if (selectedCategory.value === cat) {
    selectedCategory.value = ''
  } else {
    selectedCategory.value = cat
  }
  searchQuery.value = ''
  fetchProducts(selectedCategory.value, '')
}

function handleSearch() {
  selectedCategory.value = ''
  fetchProducts('', searchQuery.value)
}

function openDetails(product: ProductItem) {
  selectedProduct.value = product
  installSuccessMessage.value = ''
}

function closeDetails() {
  selectedProduct.value = null
  installSuccessMessage.value = ''
}

function getStatContribution(category: string) {
  if (category === 'beauty' || category === 'fragrances') {
    return { label: 'Social Points', boost: 15, color: 'text-amber-400' }
  } else if (category === 'laptops') {
    return { label: 'Productivity Points', boost: 20, color: 'text-mint' }
  } else if (category === 'groceries' || category === 'kitchen-accessories') {
    return { label: 'Vitality Points', boost: 10, color: 'text-cyan' }
  } else {
    return { label: 'Mind Points', boost: 12, color: 'text-violet' }
  }
}

function handleInstallSpec(product: ProductItem) {
  const stat = getStatContribution(product.category)
  increaseStat(product.category, stat.boost)
  installSuccessMessage.value = `UPGRADE INSTALLED: +${stat.boost} ${stat.label.toUpperCase()}!`
  
  setTimeout(() => {
    closeDetails()
  }, 1800)
}
</script>

<template>
  <div class="min-h-screen bg-bg text-text font-rajdhani py-8 px-4 md:px-8">
    <div class="max-w-[1400px] w-full mx-auto flex flex-col gap-6">
      
      <!-- Top Title Bar -->
      <div class="pb-4 border-b border-violet/20 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 class="font-orbitron font-black text-2xl md:text-3xl text-text tracking-[2.5px] uppercase">
            SYSTEM STORE
          </h1>
          <p class="text-muted text-sm mt-0.5">Acquire items that boost your real-world growth parameters (Powered by DummyJSON)</p>
        </div>

        <!-- Auth Status Bar (Strictly reads from System Authorization) -->
        <div class="self-start md:self-center">
          <div v-if="isLoggedIn" class="flex items-center gap-3 bg-[#060a1a]/85 p-3 rounded-xl border border-cyan/25 shadow-[0_0_15px_rgba(0,229,255,0.1)]">
            <span class="w-2.5 h-2.5 rounded-full bg-cyan animate-pulse"></span>
            <span class="text-xs font-bold text-cyan tracking-wider">SECURE CONNECTION ACTIVE</span>
            <button
              class="px-3 py-1 rounded bg-red-600/25 text-red-400 border border-red-500/35 text-[10px] font-bold tracking-widest uppercase hover:bg-red-500/10 cursor-pointer transition-all"
              @click="logout"
            >
              Disconnect
            </button>
          </div>
          
          <div v-else class="flex items-center gap-3 bg-red-950/20 p-3 rounded-xl border border-red-500/25">
            <span class="w-2.5 h-2.5 rounded-full bg-red-500 animate-pulse"></span>
            <span class="text-xs font-bold text-red-400 tracking-wider">OFFLINE MODE: AUTHENTICATE VIA SYSTEM NAV BAR</span>
          </div>
        </div>
      </div>

      <!-- Main Layout -->
      <div class="grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-8">
        
        <!-- Sidebar Filter -->
        <aside class="flex flex-col gap-5">
          <!-- Search Box -->
          <div class="relative">
            <input
              v-model="searchQuery"
              type="text"
              placeholder="Search gear..."
              class="w-full px-4 py-2 bg-[#060a1a]/70 border border-white/15 rounded-xl text-sm focus:border-cyan focus:outline-none"
              @keyup.enter="handleSearch"
            />
            <button
              class="absolute right-2.5 top-1/2 -translate-y-1/2 text-cyan font-bold hover:scale-115 text-sm cursor-pointer"
              @click="handleSearch"
            >
              🔍
            </button>
          </div>

          <!-- Category Tags List -->
          <div class="p-5 rounded-2xl border border-violet/25 bg-[#060a1a]/85 backdrop-blur-xl relative">
            <div class="hud-bracket tl !w-2 !h-2"></div>
            <div class="hud-bracket br !w-2 !h-2"></div>
            
            <h3 class="font-orbitron font-extrabold text-[11px] tracking-[1.8px] text-violet uppercase mb-4">
              GROWTH BOOSTERS
            </h3>

            <div class="flex flex-col gap-1.5">
              <button
                v-for="cat in categories"
                :key="cat"
                type="button"
                class="w-full text-left py-2 px-3 rounded-lg text-xs font-bold uppercase tracking-wider transition-all duration-150 cursor-pointer"
                :class="[
                  selectedCategory === cat
                    ? 'bg-cyan/15 text-cyan border border-cyan/35'
                    : 'text-muted border border-transparent hover:bg-white/5 hover:text-text'
                ]"
                @click="selectCategory(cat)"
              >
                {{ cat.replace('-', ' ') }}
              </button>
            </div>
          </div>
        </aside>

        <!-- Product Grid Container -->
        <div>
          <!-- Loader -->
          <div v-if="loading" class="flex flex-col items-center justify-center py-20 gap-4">
            <div class="w-10 h-10 border-4 border-cyan/30 border-t-cyan rounded-full animate-spin"></div>
            <span class="font-orbitron text-xs tracking-widest text-cyan font-bold uppercase animate-pulse">Syncing catalog...</span>
          </div>

          <!-- Error message -->
          <div v-else-if="errorMessage" class="p-6 border border-red-500/20 bg-red-500/5 rounded-2xl text-center">
            <p class="text-red-400 font-bold text-sm">{{ errorMessage }}</p>
          </div>

          <!-- Empty list -->
          <div v-else-if="products.length === 0" class="p-20 border border-white/5 bg-[#060a1a]/20 rounded-2xl text-center">
            <p class="text-muted text-sm font-semibold uppercase tracking-wider">No matching gear found</p>
          </div>

          <!-- Grid items -->
          <div v-else class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
            <article
              v-for="prod in products"
              :key="prod.id"
              class="p-5 rounded-2xl border border-white/5 bg-[#060a1a]/70 flex flex-col justify-between hover:border-cyan/25 hover:-translate-y-0.5 transition-all duration-200"
            >
              <div>
                <!-- Image Wrapper -->
                <div class="w-full aspect-[4/3] rounded-xl overflow-hidden border border-white/5 bg-black/35 mb-4 flex items-center justify-center p-4 relative">
                  <img :src="prod.thumbnail" :alt="prod.title" class="max-w-full max-h-full object-contain" />
                  
                  <!-- Stat Benefit Kicker -->
                  <span
                    class="absolute bottom-3 left-3 px-2 py-0.5 rounded text-[8px] font-black uppercase font-orbitron border"
                    :class="[
                      prod.category === 'beauty' || prod.category === 'fragrances' ? 'bg-amber-500/15 border-amber-500/35 text-amber-400' : '',
                      prod.category === 'laptops' ? 'bg-mint/15 border-mint/35 text-mint' : '',
                      prod.category === 'groceries' || prod.category === 'kitchen-accessories' ? 'bg-cyan/15 border-cyan/35 text-cyan' : '',
                      prod.category !== 'beauty' && prod.category !== 'fragrances' && prod.category !== 'laptops' && prod.category !== 'groceries' && prod.category !== 'kitchen-accessories' ? 'bg-violet/15 border-violet/35 text-violet' : ''
                    ]"
                  >
                    +{{ getStatContribution(prod.category).boost }} {{ getStatContribution(prod.category).label.split(' ')[0] }}
                  </span>
                </div>

                <div class="flex justify-between items-baseline gap-2 mb-1.5">
                  <span class="text-[9px] font-bold text-muted/50 uppercase tracking-widest">{{ prod.category }}</span>
                  <span class="text-[9px] font-black text-violet tracking-widest uppercase">{{ prod.brand || 'SYSTEM' }}</span>
                </div>

                <h3 class="font-orbitron font-extrabold text-[15px] text-text uppercase tracking-wide line-clamp-1 mb-2">
                  {{ prod.title }}
                </h3>
                <p class="text-muted text-xs leading-relaxed line-clamp-2 mb-4">
                  {{ prod.description }}
                </p>
              </div>

              <!-- Price & Action -->
              <div class="flex items-center justify-between pt-3.5 border-t border-white/5 mt-auto">
                <div>
                  <span class="block text-[8px] text-muted/40 font-bold uppercase tracking-wider mb-0.5">CREDITS</span>
                  <strong class="font-orbitron text-[15px] text-cyan tracking-wider">
                    ${{ prod.price.toFixed(2) }}
                  </strong>
                </div>

                <button
                  type="button"
                  class="border border-cyan/50 hover:bg-cyan/10 hover:shadow-[0_0_12px_rgba(0,229,255,0.35)] text-cyan px-4 py-1.5 rounded-md font-orbitron text-[9px] font-black tracking-widest uppercase transition-all duration-150 cursor-pointer"
                  @click="openDetails(prod)"
                >
                  UPGRADE SPEC
                </button>
              </div>
            </article>
          </div>
        </div>

      </div>

    </div>

    <!-- Product Details Modal Overlay -->
    <Transition name="auth-modal">
      <div
        v-if="selectedProduct"
        class="fixed inset-0 z-[1000] grid place-items-center p-6 bg-[#030617]/85 backdrop-blur-md overflow-y-auto"
        @click.self="closeDetails"
      >
        <div class="relative w-full max-w-[550px] p-8 rounded-[18px] border border-cyan/25 bg-[#060a1a]/90 backdrop-blur-xl shadow-card-glow">
          
          <!-- Close Button -->
          <button
            class="auth-close-btn"
            type="button"
            aria-label="Close product details"
            @click="closeDetails"
          >
            ✕
          </button>

          <!-- HUD Brackets -->
          <div class="hud-bracket tl"></div>
          <div class="hud-bracket tr"></div>
          <div class="hud-bracket bl"></div>
          <div class="hud-bracket br"></div>

          <!-- Title & Brand -->
          <span class="text-[9px] font-bold text-violet tracking-widest uppercase mb-1.5 block">
            {{ selectedProduct.brand || 'SYSTEM UPGRADE' }}
          </span>
          <h2 class="font-orbitron font-black text-2xl text-text tracking-wide mb-3 uppercase leading-tight">
            {{ selectedProduct.title }}
          </h2>

          <!-- Main Info Row -->
          <div class="grid grid-cols-[140px_1fr] gap-6 mb-5 items-start">
            <div class="aspect-square bg-black/40 border border-white/10 rounded-xl p-3 flex items-center justify-center">
              <img :src="selectedProduct.thumbnail" :alt="selectedProduct.title" class="max-w-full max-h-full object-contain" />
            </div>

            <div class="flex flex-col gap-2.5 text-xs">
              <div class="flex justify-between border-b border-white/5 pb-1">
                <span class="text-muted">Category</span>
                <span class="font-bold text-text uppercase">{{ selectedProduct.category }}</span>
              </div>
              <div class="flex justify-between border-b border-white/5 pb-1">
                <span class="text-muted">Status</span>
                <span class="font-bold text-mint uppercase">{{ selectedProduct.availabilityStatus }} ({{ selectedProduct.stock }} in stock)</span>
              </div>
              <div class="flex justify-between border-b border-white/5 pb-1">
                <span class="text-muted">Rating</span>
                <span class="font-bold text-cyan">⭐ {{ selectedProduct.rating }}</span>
              </div>
              <div class="flex justify-between border-b border-white/5 pb-1">
                <span class="text-muted">Parameter Boost</span>
                <span class="font-black uppercase" :class="getStatContribution(selectedProduct.category).color">
                  +{{ getStatContribution(selectedProduct.category).boost }} {{ getStatContribution(selectedProduct.category).label }}
                </span>
              </div>
            </div>
          </div>

          <!-- Description -->
          <p class="text-muted text-xs leading-relaxed mb-6">
            {{ selectedProduct.description }}
          </p>

          <!-- Success Alert Message -->
          <div v-if="installSuccessMessage" class="p-3 border border-mint/20 bg-mint/5 rounded-lg text-center font-orbitron font-bold text-xs text-mint uppercase tracking-wider animate-pulse mb-6">
            {{ installSuccessMessage }}
          </div>

          <!-- Reviews list -->
          <div v-if="selectedProduct.reviews && selectedProduct.reviews.length" class="mb-6">
            <h4 class="font-orbitron font-black text-[10px] tracking-wider text-violet uppercase mb-3">TESTIMONIAL LOGS</h4>
            <div class="flex flex-col gap-2.5 max-h-[120px] overflow-y-auto pr-1">
              <div
                v-for="(rev, idx) in selectedProduct.reviews"
                :key="idx"
                class="p-2.5 rounded bg-white/[0.01] border border-white/5 text-[11px]"
              >
                <div class="flex justify-between mb-1">
                  <span class="font-bold text-text">{{ rev.reviewerName }}</span>
                  <span class="text-[9px] text-muted">{{ rev.date.split('T')[0] }}</span>
                </div>
                <p class="text-muted italic">"{{ rev.comment }}"</p>
              </div>
            </div>
          </div>

          <!-- Footer Price and Buy -->
          <div class="flex items-center justify-between pt-5 border-t border-white/5">
            <div>
              <span class="block text-[8px] text-muted/40 font-bold uppercase tracking-wider mb-1">CREDITS REQUIRED</span>
              <strong class="font-orbitron text-lg tracking-wider text-cyan drop-shadow-[0_0_8px_#00e5ff]">
                ${{ selectedProduct.price.toFixed(2) }}
              </strong>
            </div>

            <button
              class="primary-button !min-h-[46px] px-8 shadow-cyan-glow tracking-[1.5px] disabled:opacity-50 disabled:cursor-not-allowed"
              type="button"
              :disabled="installSuccessMessage !== ''"
              @click="handleInstallSpec(selectedProduct)"
            >
              INSTALL SPEC
            </button>
          </div>

        </div>
      </div>
    </Transition>

  </div>
</template>

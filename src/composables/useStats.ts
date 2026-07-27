import { ref } from 'vue'

const vitality = ref<number>(87)
const mind = ref<number>(74)
const productivity = ref<number>(92)
const social = ref<number>(61)

export function useStats() {
  function increaseStat(category: string, amount: number) {
    if (category === 'beauty' || category === 'fragrances') {
      social.value = Math.min(social.value + amount, 100)
    } else if (category === 'laptops') {
      productivity.value = Math.min(productivity.value + amount, 100)
    } else if (category === 'groceries' || category === 'kitchen-accessories') {
      vitality.value = Math.min(vitality.value + amount, 100)
    } else {
      mind.value = Math.min(mind.value + amount, 100)
    }
  }

  return {
    vitality,
    mind,
    productivity,
    social,
    increaseStat
  }
}

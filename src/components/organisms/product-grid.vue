<script setup lang="ts">
import type { Product } from '../../types/product'
import ProductCard from '../molecules/product-card.vue'

defineProps<{
    products: Product[]
    placedQuantities?: ReadonlyMap<string, number>
}>()

const emit = defineEmits<{ placeOrder: [productId: string, quantity: number] }>()
</script>

<template>
    <div class="product-grid">
        <ProductCard
            v-for="product in products"
            :key="product.id"
            :product="product"
            :placed-quantity="placedQuantities?.get(product.id)"
            @place-order="emit('placeOrder', product.id, $event)"
        />
    </div>
</template>

<style scoped lang="scss">
@use '../../styles/variables' as v;

.product-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: v.$spacing-lg;
}

@media (max-width: 760px) {
    .product-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: v.$spacing-md;
    }
}

@media (max-width: 500px) {
    .product-grid {
        grid-template-columns: 1fr;
    }
}
</style>

<script setup lang="ts">
import { Search } from 'lucide-vue-next'
import CloseButton from '../atoms/close-button.vue'

defineProps<{
    label: string
    placeholder?: string
    clearLabel?: string
}>()

const query = defineModel<string>({ required: true })


function clearSearch() {
    query.value = ''
}

</script>

<template>
    <div class="search-bar" >
        <Search class="search-bar__icon" :size="18" aria-hidden="true" />

        <input
            v-model="query" 
            class="search-bar__input"
            type="search"
            :aria-label="label"
            :placeholder="placeholder"
        />

        <CloseButton
            v-if="query"
            class="search-bar__clear"
            :label="clearLabel ?? 'Clear search'"
            plain
            @click="clearSearch"
        />
    </div>
</template>

<style scoped lang="scss">
@use '../../styles/variables' as v;

.search-bar {
    display: flex;
    align-items: center;
    gap: v.$spacing-sm;
    min-height: 52px;
    padding: v.$spacing-xs v.$spacing-lg v.$spacing-xs v.$spacing-lg;
    border: 1px solid v.$color-secondary;
    border-radius: v.$radius-lg;
    background-color: v.$color-white;
    box-shadow: 0 3px 10px rgba(v.$color-primary, 0.08);
}

.search-bar__icon {
    flex-shrink: 0;
}

.search-bar__input {
    flex: 1;
    min-width: 0;
    padding: v.$spacing-sm 0;
    border: 0;
    outline: 0;
    background: transparent;
    color: inherit;
    font: inherit;
}

.search-bar__input::-webkit-search-cancel-button {
    appearance: none;
}

.search-bar__clear {
    flex-shrink: 0;
}
</style>

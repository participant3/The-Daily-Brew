<script setup lang="ts">
import ExploreButton from '../atoms/explore-button.vue'
import CoffeeImage from '../../assets/coffee/coffee.png'
import { useRouter } from 'vue-router'
import { translate } from '../../i18n'

const router = useRouter()
function openMenu() {
    router.push('/menu')
}
</script>

<template>
    <section class="intro-section">
        <div class="intro-section-content">
            <p class="intro-section-subtitle">{{ translate('intro_section.hook') }}</p>

            <h1 class="intro-section-title">{{ translate('intro_section.title_msg') }}</h1>

            <p class="intro-section-description">
                {{ translate('intro_section.sub_text') }}
            </p>

            <ExploreButton
                :text="translate('explore_our_menu_button.explore_our_menu_button')"
                @click="openMenu"
            />
        </div>
        <img
            class="intro-section-image" :src="CoffeeImage" alt="A freshly brewed cup of coffee"/>
    </section>
</template>

<style scoped lang="scss">
@use '../../styles/variables' as v;
@use '../../styles/mixins' as m;

.intro-section {
    @include m.flex-between;
    padding: 64px;
    gap: v.$spacing-xl;
    min-height: 600px;
}

.intro-section-content {
    flex: 1;
    min-width: 0;
}

.intro-section-subtitle {
    color: v.$color-secondary;
    font-size: 18px;
    font-weight: bolder;
    letter-spacing: 2px;
    margin-bottom: v.$spacing-md;
}

.intro-section-title {
    font-size: 56px;
    margin-bottom: v.$spacing-lg;
}

.intro-section-description {
    font-size: 20px;
    line-height: 1.6;
    margin-bottom: v.$spacing-xl;
}

.intro-section-image {
    width: 45%;
    max-width: 500px;
    aspect-ratio: 1;
    object-fit: cover;
    border-radius: v.$radius-lg;
}

@media (max-width: 1024px) {
    .intro-section {
        padding: v.$spacing-xl;
        min-height: 0;
    }

    .intro-section-title {
        font-size: 44px;
    }
}

@media (max-width: 760px) {
    .intro-section {
        flex-direction: column;
        padding: v.$spacing-xl v.$spacing-md;
        gap: v.$spacing-lg;
        text-align: center;
    }

    .intro-section-content {
        max-width: 520px;
    }

    .intro-section-image {
        width: 100%;
    }
}

@media (max-width: 480px) {
    .intro-section-title {
        font-size: 34px;
        margin-bottom: v.$spacing-md;
    }

    .intro-section-description {
        font-size: 18px;
        margin-bottom: v.$spacing-lg;
    }
}
</style>

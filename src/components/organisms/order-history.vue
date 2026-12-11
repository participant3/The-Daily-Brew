<script setup lang="ts">
import { computed } from "vue";
import { useRouter } from "vue-router";
import { store } from "../../../stores/auth-store";
import { feedbackStore } from "../../../stores/feedback-store";
import { orderStore } from "../../../stores/order-store";
import { language, translate } from "../../../utils/i18n";
import { feedbackQuestions } from "../../types/feedback";
import type { SavedFeedback } from "../../types/feedback";
import type { Order } from "../../types/order";
import ExploreButton from "../atoms/explore-button.vue";
import SectionDivider from "../atoms/section-divider.vue";
import StarRating from "../atoms/star-rating.vue";
import TransactionCard from "../atoms/transaction-card.vue";

const router = useRouter();
const previousFeedback = computed<SavedFeedback[]>(() => {
  const user = store.state.user;
  return user ? feedbackStore.getters.getFeedbackByUser(user.id) : [];
});

const previousOrders = computed(() => {
  const user = store.state.user;
  if (!user) return [];

  const orders: Order[] = orderStore.getters.getOrdersByUser(user.id);
  return orders.sort(
    (first, second) => Date.parse(second.date) - Date.parse(first.date),
  );
});
</script>

<template>
  <section v-if="previousOrders.length" class="profile-orders">
    <h2>{{ translate("profile.previous_orders") }}</h2>

    <ul class="profile-orders__list">
      <li v-for="order in previousOrders" :key="order.id">
        <TransactionCard :order="order" />
      </li>
    </ul>
  </section>
  <div v-else-if="store.getters.isAuthenticated" class="profile-orders">
    <p>{{ translate("profile.no_orders") }}</p>
    <ExploreButton
      class="profile-orders__menu-button"
      type="button"
      :text="translate('profile.go_to_menu')"
      @click="router.push({ name: 'menu' })"
    />
  </div>

  <section v-if="previousFeedback.length" class="profile-feedback">
    <SectionDivider />
    <h2>{{ translate("profile.previous_feedback") }}</h2>

    <ul class="profile-feedback__list">
      <li v-for="entry in previousFeedback" :key="entry.id">
        <article class="profile-feedback__card">
          <h3>
            <time :datetime="entry.date">
              {{ new Date(entry.date).toLocaleDateString(language) }}
            </time>
          </h3>
          <dl class="profile-feedback__ratings">
            <div v-for="question in feedbackQuestions" :key="question.field">
              <dt>{{ translate(question.label) }}</dt>
              <dd><StarRating :rating="entry[question.field]" /></dd>
            </div>
          </dl>
          <p v-if="entry.feedback" class="profile-feedback__comment">{{ entry.feedback }}</p>
        </article>
      </li>
    </ul>
  </section>
</template>

<style scoped lang="scss">
@use "../../styles/variables" as v;

.profile-orders {
  margin-top: 5%;

  &__menu-button {
    margin-top: v.$spacing-md;
    padding: 12px v.$spacing-xl;
    font-size: 20px;
  }

  &__list {
    display: grid;
    gap: v.$spacing-lg;
    padding: 0;
    list-style: none;
  }
}

.profile-feedback {
  display: grid;
  gap: v.$spacing-md;
  margin-top: v.$spacing-xl;

  &__list {
    display: grid;
    gap: v.$spacing-lg;
    list-style: none;
  }

  &__card {
    padding: v.$spacing-md;
    border: 1px solid v.$color-secondary;
    border-radius: v.$radius-lg;
    background: v.$color-cream;
    color: v.$color-primary;
  }

  &__ratings {
    display: grid;
    gap: v.$spacing-sm;
    margin-top: v.$spacing-md;
  }

  &__comment {
    margin-top: v.$spacing-md;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
  }
}
</style>

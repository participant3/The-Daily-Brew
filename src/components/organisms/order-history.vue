<script setup lang="ts">
import { computed } from "vue";
import { useRouter } from "vue-router";
import { store } from "../../../stores/auth-store";
import { orderStore } from "../../../stores/order-store";
import { translate } from "../../../utils/i18n";
import type { Order } from "../../types/order";
import ExploreButton from "../atoms/explore-button.vue";
import TransactionCard from "../atoms/transaction-card.vue";

const router = useRouter();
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
</style>

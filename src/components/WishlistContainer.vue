<script setup lang="ts">
import { ref, onMounted } from 'vue';
import Sortable from 'sortablejs';
import WishlistItem from './WishlistItem.vue';

// Define the interface for the item prop
interface WishlistItemType {
    id: string;
    url: string;
    title: string;
    description: string;
    image: string;
    store: string;
    price: string;
    createdAt: string;
}

const props = defineProps<{
  items: WishlistItemType[]
}>();

const emit = defineEmits(['update:items', 'remove-item']);

const wishlistItemsContainer = ref<HTMLElement | null>(null);
const sortable = ref<Sortable | null>(null);

onMounted(() => {
    if (wishlistItemsContainer.value) {
        sortable.value = new Sortable(wishlistItemsContainer.value, {
            animation: 150,
            ghostClass: 'sortable-ghost',
            chosenClass: 'sortable-chosen',
            onEnd: handleDragEnd,
        });
    }
});

function handleDragEnd() {
    if (!wishlistItemsContainer.value) return;
    const newOrderedIds = [...(wishlistItemsContainer.value.children as HTMLCollectionOf<HTMLElement>)].map(el => el.dataset.id);
    const newItems = [...props.items].sort((a, b) => {
        const indexA = newOrderedIds.indexOf(a.id);
        const indexB = newOrderedIds.indexOf(b.id);
        return indexA - indexB;
    });
    emit('update:items', newItems);
}

function handleRemoveItem(itemId: string) {
    emit('remove-item', itemId);
}

</script>

<template>
    <main>
        <div ref="wishlistItemsContainer" class="space-y-4">
            <WishlistItem v-for="item in items" :key="item.id" :item="item" @remove-item="handleRemoveItem" :data-id="item.id" />
        </div>
        <div v-if="!items || items.length === 0" class="text-center py-10 px-4 bg-white dark:bg-slate-800/50 rounded-lg shadow-sm">
            <h3 class="text-xl font-semibold text-slate-700 dark:text-slate-200">Your Wishlist is Empty</h3>
            <p class="text-slate-500 dark:text-slate-400 mt-2">Paste a link above to add your first item!</p>
        </div>
    </main>
</template>

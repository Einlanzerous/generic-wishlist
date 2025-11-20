<script setup lang="ts">
import { ref } from 'vue';

const emit = defineEmits(['add-item']);

const urlInput = ref<HTMLInputElement | null>(null);
const addButton = ref<HTMLButtonElement | null>(null);
const addIcon = ref<HTMLElement | null>(null);
const loadingSpinner = ref<HTMLElement | null>(null);
const isLoading = ref(false);

async function handleAddItem(e: Event) {
    e.preventDefault();
    if (!urlInput.value) return;
    const url = urlInput.value.value.trim();
    if (!url) return;

    isLoading.value = true;
    emit('add-item', url, (success: boolean) => {
        isLoading.value = false;
        if (success && urlInput.value) {
            urlInput.value.value = '';
        }
    });
}
</script>

<template>
    <div class="bg-white dark:bg-gray-800 rounded-3xl shadow-sm ring-1 ring-gray-900/10 dark:ring-white/10 p-4 mb-8 sticky top-4 z-10 transition-all duration-200">
        <form @submit="handleAddItem" class="flex items-center gap-3">
            <div class="relative flex-grow group">
                <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-gray-400 group-focus-within:text-indigo-500 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                    </svg>
                </div>
                <input ref="urlInput" type="url" placeholder="Paste a link to add an item..." class="block w-full pl-10 pr-3 py-3 border-0 bg-gray-50 dark:bg-gray-900/50 rounded-xl text-gray-900 dark:text-white placeholder:text-gray-400 focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-400 sm:text-sm sm:leading-6 transition-all duration-200" required :disabled="isLoading">
            </div>
            <button type="submit" ref="addButton" class="bg-indigo-600 hover:bg-indigo-500 text-white font-semibold p-3 rounded-xl shadow-sm hover:shadow focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 transition-all duration-200 flex items-center justify-center w-12 h-12 disabled:opacity-70 disabled:cursor-not-allowed" :disabled="isLoading">
                <svg ref="addIcon" v-if="!isLoading" xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 16 16">
                  <path d="M8 4a.5.5 0 0 1 .5.5v3h3a.5.5 0 0 1 0 1h-3v3a.5.5 0 0 1-1 0v-3h-3a.5.5 0 0 1 0-1h3v-3A.5.5 0 0 1 8 4z"/>
                </svg>
                <div ref="loadingSpinner" v-if="isLoading" class="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
            </button>
        </form>
    </div>
</template>

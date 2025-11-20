<script setup lang="ts">
import { ref } from 'vue';

const props = defineProps({
  title: String,
});

const emit = defineEmits(['update:title', 'share']);

const wishlistTitle = ref<HTMLElement | null>(null);

function handleTitleChange(e: Event) {
  const target = e.target as HTMLElement;
  const newTitle = target.textContent?.trim();
  if (newTitle && newTitle !== props.title) {
    emit('update:title', newTitle);
  } else {
    target.textContent = props.title || '';
  }
}

function handleShare() {
    emit('share');
}
</script>

<template>
    <header class="flex flex-col sm:flex-row justify-between items-center mb-8 gap-4">
        <!-- NEW Pill Button Header -->
        <div class="flex items-center bg-white dark:bg-gray-800 rounded-full shadow-sm ring-1 ring-gray-900/10 dark:ring-white/10 w-full transition-all duration-200 focus-within:ring-2 focus-within:ring-indigo-500 dark:focus-within:ring-indigo-400">
            <button @click="handleShare" title="Copy Share Link" class="flex-shrink-0 flex items-center gap-2 pl-4 pr-3 py-2.5 text-sm font-medium text-indigo-600 dark:text-indigo-400 hover:bg-gray-50 dark:hover:bg-white/5 rounded-l-full transition-colors group">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="group-hover:scale-110 transition-transform" viewBox="0 0 16 16">
                    <path d="M4.715 6.542 3.343 7.914a3 3 0 1 0 4.243 4.243l1.828-1.829A3 3 0 0 0 8.586 5.5L8 6.086a1.002 1.002 0 0 0-.154.199 2 2 0 0 1 .861 3.337L6.88 11.45a2 2 0 1 1-2.83-2.83l.793-.792a4.018 4.018 0 0 1-.128-1.287z"/>
                    <path d="M6.586 4.672A3 3 0 0 0 7.414 9.5l.775-.776a2 2 0 0 1-.896-3.346L9.12 3.55a2 2 0 1 1 2.83 2.83l-.793.792c.112.42.155.855.128 1.287l1.372-1.372a3 3 0 1 0-4.243-4.243L6.586 4.672z"/>
                </svg>
                <span>Share</span>
            </button>
            <div class="w-px self-stretch bg-gray-200 dark:bg-gray-700 my-2"></div> <!-- Divider -->
            <h1 @blur="handleTitleChange" ref="wishlistTitle" contenteditable="true" class="flex-grow text-center text-lg font-semibold text-gray-900 dark:text-white cursor-text px-4 py-2 bg-transparent truncate outline-none">
                {{ title }}
            </h1>
        </div>
    </header>
</template>

<script setup lang="ts">
interface WishlistItem {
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
  item: WishlistItem
}>();

const emit = defineEmits(['remove-item']);

const retailerLogos: Record<string, string> = {
    'amazon': 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA5MCA0MCIgZmlsbD0iY3VycmVudENvbG9yIj48cGF0aCBkPSJNOS42NCAzMS45M2MtMS4yMyAwLTQuMTIgMS4zMy00LjEyIDMuNDggMCAxLjQ0IDEuMDMgMi4xNSAyLjA4IDIuMTUgMS4yMyAwIDMuNjMtMS4zIDMuNjMtMy4yMyAwLTEuNDQtMS4yMy0yLjQtMi41OS0yLjR6bTI4LjU0IDEuMDNjLS41MiAwLS44My4zMS0uODMuNzggMCAuNDQuMjguNzIuODMuNzIuNTggMCAuODUtLjI4Ljg1LS43MiAwLS40Ny0uMy0uNzgtLjg1LS43OHptMjAuNDggMS42M2MtLjA4LS4xMS0uMjYtLjE5LS40NC0uMTktLjUgMC0uNjkuNDctLjY5Ljg4IDAgLjE5LjA1LjU1LjA4LjY2LjA1LjE5LjE5LjMxLjM5LjMxLjQxIDAgLjYtLjQxLjYtLjgxIDAtLjI4LS4wNi0uNjEtLjEzLS44NXptLTUuMzktMy4yM2MtMy43MSAwLTYuMjUgMi4zNy02LjI1IDUuNjIgMCAyLjQ4IDEuNTggNC4zMyAzLjc5IDQuMzMgMi4xMyAwIDMuNDQtMS4yNiAzLjY4LTIuMjNsLS41NS0uMjJjLS4xOS41NS0uNzUgMS4xLTEuOTMgMS4xLTEuNDcgMC0yLjM0LTEuMDYtMi4zNC0yLjc0IDAtMi4wOCAxLjQ3LTIuODUgMy4xNC0yLjg1IDEuMjggMCAyLjE4LjU1IDIuNTYgMS4wMWwtLjQxLjQxYy0uNTgtLjY5LTEuNDQtLjk4LTIuMi0uOTh6bS0zOS45NC0xMS4zM0M3LjUgMy4zMSAxMy42MS4xMyAyMy45NC4xM2M3LjQ4IDAgMTMuNDMgMi4yMyAxMy40MyA2LjE4IDAgMi40My0yLjM3IDMuNjYtNS4xMyAzLjY2aC0yLjg4Yy0yLjA4IDAtMy4yOC45My0zLjI4IDIuMjggMCAxLjY4IDEuMyAzLjAzIDQuNjYgMy4xMWwyLjUuMDVjNi42NC4xNiA5Ljk5IDIuNDMgOS45OSA2LjIgMCAzLjU4LTMuMDggNi40Ny03Ljk2IDYuNDctNC45MSAwLTkuNDktMi41My0xMC44OC01LjQxbC42MS0uMzFjLjgyIDIuMDEgMy43MSAzLjg0IDYuODggMy44NCAzLjQxIDAgNS40MS0xLjc5IDUuNDEtNC4yMSAwLTIuNzctMi42NC0zLjg0LTYuNDctNC4wNGwtMy4xMS0uMDhjLTUuNTYtLjE2LTguNDQtMi4xOC04LjQ0LTUuNTkgMC0zLjI4IDIuNzktNS43IDcuMDctNS43IDMuODIgMCA2LjQyIDEuNjggNy41NiAzLjMzbC0uNTguMzdjLS45My0xLjM2LTIuOTMtMi42Mi01LjA4LTIuNjItMy4wMyAwLTQuNzQgMS41OC00Ljc4IDMuNzYtLjAxLjkyLjQxIDEuNDcgMS4zMyAxLjQ3aDEuNjFjMy4zMSAwIDYuNTctMS4xOCA2LjU3LTMuNjYgMC0yLjE4LTIuNDgtMy40MS01LjU5LTMuNDEtNi4wNiAwLTkuNzcgMy4zMy0xMC4zNiA3LjEzbS0uNjYgMS4zM2wtLjY5LjA4Yy0uNjEgMy4yOC45MyA1LjggNC4wMSA1LjggMy4yMyAwIDQuNDgtMS42OSA0LjQ4LTMuNjEgMC0xLjU4LS43OC0yLjQzLTIuMzEtMi4xM2MtMS42MSAwLTIuMTguMy0zLjM1LjE2em00Ny4zMi0xMS43NGMuNjYtLjQxIDEuNTMtLjYxIDIuMzQtLjYxIDEuNDcgMCAyLjI4LjgyIDIuMjggMS4... [truncated]',
    'best buy': 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIj48cGF0aCBkPSJNMyAyMWg0Ljc5NmwxLjQ5NS0yLjM1My00LjExOC02LjA4M0wuOTggMjFIMnYtMS4zN2gxLjQyMmwzLjI4Ny01LjEyMyAzLjI4NiA1LjEyM0gxMVYyMWgxLjAyM2wtMy4xOTItNC45NTQtNC4xMTggNi4wODNIMy4yMDJWMjF6TTIxLjQ5OSAzSDQuMjQ1bC0uOTk4IDEuNDc0IDYuNjQyIDkuODAzIDEuNDk2LTIuMzUzVjMuNDI0aDguMjU2bDEuNDk1IDIuMzUzVjIxaDEuODU3VjMuNzIzTDIxLjUgM3ptLTMuMjkyIDMuNjg3aC00LjU1NHY0LjU1NGg0LjU1NHYtNC41NTR6Ii8+PC9zdmc+',
    'walmart': 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIj48cGF0aCBkPSJNMjAuMzc0IDE4LjA1N2MtMS4xNzYgMC0yLjE0NS45NTItMi4xNDUgMi4xMTcgMCAuMiA2LjQzNy0xMC41MyA2LjQzNy0xMC41M0wyMC4zNzQgMTguMDU3em0tOC42ODctOC40NmMtMS4xNzcgMC0yLjE0Ni45NTMtMi4xNDYgMi4xMTggMCAuMiA2LjQzOC0xMC41MzEgNi40MzgtMTAuNTMxTDEzLjA2MiA5LjU5N2gtMS4zNzV6bS0xLjM3NSAwYy0xLjE3NiAwLTIuMTQ1Ljk1My0yLjE0NSAyLjExOCAwIC4yIDYuNDM3LTEwLjUzMSA2LjQzNy0xMC41MzFMMTEuNjg3IDkuNTk3ek0yLjk2MiA5LjU5N2MtMS4xNzYgMC0yLjE0NS45NTMtMi4xNDUgMi4xMTggMCAuMTk5IDYuNDM3LTEwLjUzMSA2LjQzNy0xMC41MzFMMi45NjIgOS41OTd6bTE2LjA5OSAwYy0xLjE3NyAwLTIuMTQ2Ljk1My0yLjE0NiAyLjExOCAwIC4yIDYuNDM4LTEwLjUzMSA2LjQzOC0xMC41MzFMMTkuMDYxIDkuNTk3em0tNC4zMTIgOC40NmMtMS4xNzYgMC0yLjE0NS45NTItMi4xNDUgMi4xMTcgMCAuMiA2LjQzNy0xMC41MyA2LjQzNy0xMC41M0wxNC43NDkgMTguMDU3eiIvPjwvc3ZnPg==',
    'target': 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIj48cGF0aCBkPSJNMTEuOTk5IDJDNi40NzcgMiAyIDYuNDc3IDIgMTJzNC40NzcgMTAgOS45OTkgMTBDMTcuNTIyIDIyIDIyIDE3LjUyMiAyMiAxMnM0LjQ3OC0xMC0xMC4wMDEtMTB6bTAgMTYuNzVjLTMuNzE4IDAtNi43NS0zLjAzMy02Ljc1LTYuNzVTOC4yODEgNS4yNSA5Ljk5OSA1LjI1czYuNzUgMy4wMzMgNi43NSA2Ljc1UzE1LjcxNyAxOC43NSAxMS45OTkgMTguNzV6Ii8+PHBhdGggZD0iTTEyIDcuMjVjLTIuNjE5IDAtNC43NSA1LjEyNS00Ljc1IDQuNzUgMCAyLjYxOSA1LjEyNS00Ljc1IDQuNzUgNC43NSA1LjEyNSAwIDQuNzUtNS4xMjUgNC43NS00Ljc1IDAtMi42MTktNS4xMjUtNC43NS00Ljc1LTQuNzV6Ii8+PC9zdmc+',
    'bookshop': 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIj48cGF0aCBkPSJNMy40MDcgNEg0djE2aDEzLjc2NEwxNC45MiAxMC42MyAyMS4xMiA0aC02LjA4M2wtMy40NjYgNS45MS0zLjQ2Ny01LjkxSDMuNDA4em0xNy41NzQgMTZIMjJ2Ljc2N0wyMC45ODEgMjFIMi45ODJMMiAyMC4yMzRWMy43NjdMMi45ODIgM2gyLjUwM2w0LjUyMiA3LjY4TDExLjExIDNIMjEuOTgybC03LjIwMyA5LjQ4TDE4Ljk4MSAyMEgyMXoiLz48L3N2Zz4=',
};

function getFallbackLogo(storeName: string): string | null {
    if (!storeName) return null;
    const lowerStoreName = storeName.toLowerCase();
    for (const key in retailerLogos) {
        if (lowerStoreName.includes(key)) {
            return retailerLogos[key];
        }
    }
    return null;
}

function formatDate(isoString: string): string {
    if (!isoString) return '';
    const date = new Date(isoString);
    return date.toLocaleString('default', { month: 'long', year: 'numeric' });
}

function handleRemoveItem() {
    emit('remove-item', props.item.id);
}
</script>

<template>
    <div class="item-card bg-white dark:bg-gray-800 p-6 rounded-3xl shadow-sm ring-1 ring-gray-900/10 dark:ring-white/10 flex gap-6 items-start cursor-move transition-all duration-200 hover:shadow-md">
        <img :src="item.image || getFallbackLogo(item.store) || `https://placehold.co/128x128/e2e8f0/475569?text=No+Image`" :alt="item.title" class="w-24 h-24 md:w-32 md:h-32 object-contain rounded-2xl bg-gray-50 dark:bg-gray-900/50 flex-shrink-0 p-2 ring-1 ring-gray-900/5 dark:ring-white/5">
        <div class="flex-grow min-w-0 flex flex-col h-full">
            <div>
                <h3 class="font-semibold text-lg text-gray-900 dark:text-white line-clamp-2">{{ item.title || 'Untitled Item' }}</h3>
                <p class="text-gray-500 dark:text-gray-400 text-sm mt-1 truncate">{{ item.store || 'Unknown Store' }}</p>
                <p class="text-sm text-gray-600 dark:text-gray-300 mt-2 line-clamp-2">{{ item.description || 'No description available.' }}</p>
            </div>
            <div class="mt-auto pt-3 flex justify-between items-end">
                <div>
                   <span class="block text-green-600 font-semibold">{{ item.price || '' }}</span>
                   <span v-if="formatDate(item.createdAt)" class="block text-slate-400 dark:text-slate-500 text-xs mt-1">Added {{ formatDate(item.createdAt) }}</span>
                </div>
                <a :href="item.url" target="_blank" rel="noopener noreferrer" class="text-blue-500 hover:underline text-sm font-medium">Visit {{ item.store || 'Store' }} &rarr;</a>
            </div>
        </div>
         <button @click="handleRemoveItem" class="remove-item-btn text-slate-400 hover:text-red-500 transition-colors p-1 flex-shrink-0">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" viewBox="0 0 16 16">
              <path d="M5.5 5.5A.5.5 0 0 1 6 6v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5zm2.5 0a.5.5 0 0 1 .5.5v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5zm3 .5a.5.5 0 0 0-1 0v6a.5.5 0 0 0 1 0V6z"/>
              <path fill-rule="evenodd" d="M14.5 3a1 1 0 0 1-1 1H13v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V4h-.5a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1H6a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1h3.5a1 1 0 0 1 1 1v1zM4.118 4 4 4.059V13a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V4.059L11.882 4H4.118zM2.5 3V2h11v1h-11z"/>
            </svg>
        </button>
    </div>
</template>

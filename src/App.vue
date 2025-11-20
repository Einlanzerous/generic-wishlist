<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { initializeApp } from "firebase/app";
import { getAuth, signInAnonymously, signInWithCustomToken, type Auth } from "firebase/auth";
import { getFirestore, doc, setDoc, onSnapshot, collection, addDoc, type Firestore } from "firebase/firestore";
import WishlistHeader from './components/WishlistHeader.vue';
import AddItemForm from './components/AddItemForm.vue';
import WishlistContainer from './components/WishlistContainer.vue';

// --- Types ---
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

interface WishlistData {
    title: string;
    items: WishlistItem[];
}

interface JsonLdOffer {
    price?: string | number;
    lowPrice?: string | number;
    priceCurrency?: string;
    priceSpecification?: {
        price?: string | number;
        priceCurrency?: string;
    };
}

interface JsonLdNode {
    '@type'?: string;
    offers?: JsonLdOffer | JsonLdOffer[];
}

interface JsonLdProduct {
    '@type': string;
    offers?: JsonLdOffer | JsonLdOffer[];
}

// --- App State & Elements ---
const db = ref<Firestore | null>(null);
const auth = ref<Auth | null>(null);
const wishlistId = ref<string | null>(null);
const wishlistData = ref<WishlistData>({ title: "Wish List", items: [] });
const toast = ref<HTMLElement | null>(null);

// --- Firebase Initialization ---
async function initializeFirebase() {
    const firebaseConfig = JSON.parse(window.__firebase_config || '{}');

    if (!firebaseConfig.apiKey) {
        console.error("Firebase config is missing.");
        // You might want to show an error message to the user here
        return;
    }

    const firebaseApp = initializeApp(firebaseConfig);
    db.value = getFirestore(firebaseApp);
    auth.value = getAuth(firebaseApp);

    try {
        if (window.__initial_auth_token) {
            await signInWithCustomToken(auth.value, window.__initial_auth_token);
        } else {
            await signInAnonymously(auth.value);
        }
    } catch (error) {
        console.error("Authentication failed:", error);
        // You might want to show an error message to the user here
    }
}

// --- Data Handling ---
function getWishlistIdFromUrl() {
    return window.location.hash.substring(1);
}

async function createNewWishlist() {
    if (!db.value) return;
    const appId = window.__app_id || 'default-app-id';
    const collectionPath = `/artifacts/${appId}/public/data/wishlists`;
    const docRef = await addDoc(collection(db.value, collectionPath), {
        title: 'My Wish List',
        items: [],
        createdAt: new Date(),
    });
    wishlistId.value = docRef.id;
    window.location.hash = wishlistId.value;
    listenToWishlist(wishlistId.value);
}

function listenToWishlist(id: string) {
    if (!db.value) return;
    const appId = window.__app_id || 'default-app-id';
    const collectionPath = `/artifacts/${appId}/public/data/wishlists`;
    const docRef = doc(db.value, collectionPath, id);

    onSnapshot(docRef, (docSnap) => {
        if (docSnap.exists()) {
            wishlistData.value = docSnap.data() as WishlistData;
        } else {
            console.error("Wishlist not found. Creating a new one.");
            window.location.hash = '';
            createNewWishlist();
        }
    }, (error) => {
        console.error("Error listening to wishlist:", error);
    });
}

async function updateFirestore() {
    if (!wishlistId.value || !db.value) return;
    const appId = window.__app_id || 'default-app-id';
    const collectionPath = `/artifacts/${appId}/public/data/wishlists`;
    const docRef = doc(db.value, collectionPath, wishlistId.value);
    await setDoc(docRef, wishlistData.value, { merge: true });
}

// --- Metadata Fetching ---
async function fetchMetadata(url: string) {
    const proxyUrl = `https://corsproxy.io/?${encodeURIComponent(url)}`;
    try {
        const response = await fetch(proxyUrl);
        if (!response.ok) throw new Error('Network response was not ok');
        const html = await response.text();
        const doc = new DOMParser().parseFromString(html, 'text/html');
        const getMeta = (prop: string) => doc.querySelector(`meta[property='${prop}'], meta[name='${prop}']`)?.getAttribute('content');

        let price = '';

        // 1. Try to find JSON-LD structured data (most reliable)
        const jsonLdScript = doc.querySelector('script[type="application/ld+json"]');
        if (jsonLdScript) {
            try {
                const jsonData = JSON.parse(jsonLdScript.textContent || '{}');
                const dataGraph = jsonData['@graph'] || (Array.isArray(jsonData) ? jsonData : [jsonData]);
                const productData = dataGraph.find((d: JsonLdNode) => (d['@type'] === 'Product' || d['@type'] === 'Book') && d.offers) as JsonLdProduct | undefined;

                if (productData && productData.offers) {
                    const offers = Array.isArray(productData.offers) ? productData.offers : [productData.offers];
                    const offer = offers.find((o: JsonLdOffer) => o.price || o.lowPrice || (o.priceSpecification && o.priceSpecification.price));
                    if (offer) {
                        const offerPrice = offer.price || offer.lowPrice || (offer.priceSpecification && offer.priceSpecification.price);
                        const currency = offer.priceCurrency || (offer.priceSpecification && offer.priceSpecification.priceCurrency) || 'USD';
                        const currencySymbols: Record<string, string> = { 'USD': '$', 'EUR': '€', 'GBP': '£' };
                        const symbol = currencySymbols[currency] || '$';
                        price = `${symbol}${offerPrice}`;
                    }
                }
            } catch (e) {
                console.warn("Could not parse JSON-LD data.", e);
            }
        }

        // 2. Fallback to meta tags if JSON-LD fails or doesn't contain a price
        if (!price) {
            const metaPrice = getMeta('product:price:amount') || getMeta('price') || getMeta('og:price:amount');
            const metaCurrency = getMeta('product:price:currency') || getMeta('currency') || getMeta('og:price:currency') || 'USD';

            if (metaPrice) {
                 if (!isNaN(Number(metaPrice)) && !metaPrice.includes('$')) {
                    const currencySymbols: Record<string, string> = { 'USD': '$', 'EUR': '€', 'GBP': '£', 'AUD': 'A$', 'CAD': 'C$' };
                    const symbol = currencySymbols[metaCurrency] || '$';
                    price = `${symbol}${metaPrice}`;
                 } else {
                    price = metaPrice;
                 }
            }
        }

        return {
            title: getMeta('og:title') || doc.title || 'No Title Found',
            description: getMeta('og:description') || getMeta('description') || '',
            image: getMeta('og:image') || '',
            store: getMeta('og:site_name') || new URL(url).hostname.replace('www.', ''),
            price: price
        };
    } catch (error) {
        console.error("Failed to fetch metadata:", error);
        return { title: new URL(url).hostname, description: 'Could not fetch item details.', image: '', store: new URL(url).hostname.replace('www.', ''), price: '' };
    }
}

// --- Event Handlers ---
async function handleAddItem(url: string, callback: (success: boolean) => void) {
    const metadata = await fetchMetadata(url);
    const newItem: WishlistItem = {
        id: crypto.randomUUID(),
        url,
        title: metadata.title || 'New Item',
        description: metadata.description || '',
        image: metadata.image || '',
        store: metadata.store || '',
        price: metadata.price || '',
        createdAt: new Date().toISOString(),
    };

    wishlistData.value.items.push(newItem);
    await updateFirestore();
    callback(true);
}

function handleUpdateTitle(newTitle: string) {
    wishlistData.value.title = newTitle;
    updateFirestore();
}

function handleUpdateItems(newItems: WishlistItem[]) {
    wishlistData.value.items = newItems;
    updateFirestore();
}

function handleRemoveItem(itemId: string) {
    wishlistData.value.items = wishlistData.value.items.filter(item => item.id !== itemId);
    updateFirestore();
}

function handleShare() {
    const url = window.location.href;
    navigator.clipboard.writeText(url).then(() => {
        if (toast.value) {
            toast.value.classList.remove('opacity-0', 'translate-y-3');
            setTimeout(() => {
                if (toast.value) {
                    toast.value.classList.add('opacity-0', 'translate-y-3');
                }
            }, 2000);
        }
    });
}

// --- Main App Logic ---
onMounted(async () => {
    // Apply theme immediately to prevent flash of wrong theme
    const savedTheme = localStorage.getItem('theme') || 'dark'; // Default to dark
    if (savedTheme === 'dark') {
        document.documentElement.classList.add('dark');
    } else {
        document.documentElement.classList.remove('dark');
    }

    await initializeFirebase();

    if (!db.value || !auth.value) return;

    wishlistId.value = getWishlistIdFromUrl();
    if (wishlistId.value) {
        listenToWishlist(wishlistId.value);
    } else {
        await createNewWishlist();
    }
});

</script>

<template>
  <div class="w-full max-w-7xl mx-auto p-4 md:p-8">
    <WishlistHeader :title="wishlistData.title" @update:title="handleUpdateTitle" @share="handleShare" />
    <AddItemForm @add-item="handleAddItem" />
    <WishlistContainer :items="wishlistData.items" @update:items="handleUpdateItems" @remove-item="handleRemoveItem" />
  </div>

  <!-- Toast Notification -->
  <div ref="toast" class="fixed bottom-5 right-5 bg-slate-900 dark:bg-slate-50 text-white dark:text-slate-900 py-2 px-5 rounded-lg shadow-xl opacity-0 transform translate-y-3">
      Link copied to clipboard!
  </div>
</template>



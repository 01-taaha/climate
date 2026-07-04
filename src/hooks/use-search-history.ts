import { useLocalStorage } from "./use-local-storage";

interface SearchHistoryItem{
    id: string;
    query: string;
    lat: number;
    lon: number;
    name: string;
    country: string;
    state?: string;
    searchedAt: number;
}

export const useSearchHistory = () => {
    const [history, setHistory] = useLocalStorage<SearchHistoryItem[]>("searchHistory", []);

    const addToHistory = (item: Omit<SearchHistoryItem, "id" | "searchedAt">) => {
        const id = `${item.lat}-${item.lon}`;
        // Remove any existing entry with the same id
        const filtered = history.filter((h) => h.id !== id);
        const newItem: SearchHistoryItem = {
            ...item,
            id,
            searchedAt: Date.now(),
        };
        setHistory([newItem, ...filtered].slice(0, 10)); // Keep max 10
    };

    const clearHistory = () => setHistory([]);

    return {
        history,
        clearHistory,
        addToHistory,
    };
};
import { useCallback } from "react";
import { getCosmetics } from "../api/cosmeticApi";
import { useFetch } from "./useFetch";

const initialCosmetics = [];

export function useGifts() {

    const fetchCosmetics = useCallback(
        (signal) => getCosmetics(signal),
        []
    );

    const { data, loading, error } = useFetch(
        fetchCosmetics,
        initialCosmetics
    );

    return {
        cosmetics: data,
        loading,
        error
    };
}
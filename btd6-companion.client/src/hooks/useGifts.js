import { useCallback } from "react";
import { getGifts } from "../api/giftApi";
import { useFetch } from "./useFetch";

const initialGifts = [];

export function useGifts() {

    const fetchGifts = useCallback(
        (signal) => getGifts(signal),
        []
    );

    const { data, loading, error } = useFetch(
        fetchGifts,
        initialGifts
    );

    return {
        gifts: data,
        loading,
        error
    };
}

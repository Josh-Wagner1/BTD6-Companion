import { useCallback } from "react";
import { getPowers } from "../api/powerApi";
import { useFetch } from "./useFetch";

const initialPowers = [];

export function usePowers() {

    const fetchPowers = useCallback(
        (signal) => getPowers(signal),
        []
    );

    const { data, loading, error } = useFetch(
        fetchPowers,
        initialPowers
    );

    return {
        powers: data,
        loading,
        error
    };
}

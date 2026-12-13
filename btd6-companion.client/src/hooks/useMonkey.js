import { useCallback } from "react";
import { getMonkey } from "../api/monkeyApi";
import { useFetch } from "./useFetch";

export function useMonkey(name) {

    const fetchMonkey = useCallback(
        (signal) => getMonkey(name, signal),
        [name]
    );

    const { data, loading, error } = useFetch(
        fetchMonkey,
        null,
        Boolean(name)
    );

    return {
        monkey: data,
        loading,
        error
    };
}

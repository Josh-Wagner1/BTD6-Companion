import { useCallback } from "react";
import { getMonkeys } from "../api/monkeyApi";
import { useFetch } from "./useFetch";

const initialMonkeys = [];

export function useMonkeys() {

    const fetchMonkeys = useCallback(
        (signal) => getMonkeys(signal),
        []
    );

    const { data, loading, error } = useFetch(
        fetchMonkeys,
        initialMonkeys
    );

    return {
        monkeys: data,
        loading,
        error
    };
}

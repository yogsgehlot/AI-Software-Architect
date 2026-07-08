"use client";

import { useEffect, useState } from "react";
import { getJobs } from "../services/job.service";

export function useJobs() {
    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);
    useEffect(() => {
        load();
    }, []);

    async function load() {
        const result = await getJobs();
        setJobs(result);
        setLoading(false);
    }

    return { jobs, loading };
}
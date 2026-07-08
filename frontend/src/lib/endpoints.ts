export const ENDPOINTS = {
    AUTH: {
        LOGIN: "/auth/login",
        REGISTER: "/auth/register",
        PROFILE: "/auth/me",
    },

    PROJECTS: {
        LIST: "/projects",
        DETAILS: (id: number) => `/projects/${id}`,
        GENERATE: "/generate-system",
    },

    CONVERSATIONS: {
        CREATE: (projectId: number) =>
            `/projects/${projectId}/conversations`,
        DETAILS: (id: number) =>
            `/conversations/${id}`,
        MESSAGE: (id: number) =>
            `/conversations/${id}/messages`,
    },

    JOBS: {
        LIST: "/jobs",
        DETAILS: (id: number) =>
            `/jobs/${id}`,
    },

    DOWNLOADS: {
        ZIP: (id: number) =>
            `/projects/${id}/download`,
        REPORT: (id: number) =>
            `/projects/${id}/report`,
    },
};
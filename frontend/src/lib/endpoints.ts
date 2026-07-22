export const ENDPOINTS = {
    AUTH: {
        LOGIN: "/auth/login",
        REGISTER: "/auth/register",
        PROFILE: "/auth/me",
    },

    PROJECTS: {
        LIST: "/projects",
        STATS: "/projects/stats",
        DETAILS: (id: number) => `/projects/${id}`,
        GENERATE: "/generate-system",
    },

    CONVERSATIONS: {
        CREATE: (projectId: number) =>
            `/conversations/projects/${projectId}`,
        DETAILS: (id: number) =>
            `/conversations/${id}`,
        MESSAGE: (id: number) =>
            `/conversations/${id}/chat`,
    },

    JOBS: {
        LIST: "/jobs",
        DETAILS: (id: number) =>
            `/jobs/${id}`,
    },

    DOWNLOADS: {
        REPORT: (id: number) => `/projects/${id}/download/report`,
        PDF: (id: number) => `/projects/${id}/download/pdf`,
        DOCX: (id: number) => `/projects/${id}/download/docx`,
        PROJECT: (id: number) => `/projects/${id}/download/project`,
        ZIP: (id: number) => `/projects/${id}/download/zip`
    }
};
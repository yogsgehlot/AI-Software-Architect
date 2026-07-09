import api from "@/lib/api";

export async function downloadFile(url: string, filename: string) {
    const response = await api.get(
        url,
        {
            responseType: "blob"
        }
    );

    const blob = new Blob([response.data]);
    const downloadUrl = window.URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = downloadUrl;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.URL.revokeObjectURL(downloadUrl);
}
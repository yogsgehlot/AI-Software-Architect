interface Props {
    role: string;
    content: string;
}

export default function ChatMessage({ role, content }: Props) {
    const isUser = role === "user";
    return (
        <div className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
            <div className={`max-w-3xl rounded-xl p-4 ${isUser ? "bg-primary text-primary-foreground" : "bg-muted"}`}>
                <div className="whitespace-pre-wrap">
                    {content}
                </div>
            </div>
        </div>
    )
}
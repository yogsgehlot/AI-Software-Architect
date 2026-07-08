import ChatMessage from "./ChatMessage";

export default function ChatWindow({ messages }: { messages: any[] }) {
    return (
        <div className="flex-1 space-y-4 overflow-y-auto">
            {
                messages?.map((message: any) => <ChatMessage key={message.id} role={message.role} content={message.content} />)
            }
        </div>
    )
}
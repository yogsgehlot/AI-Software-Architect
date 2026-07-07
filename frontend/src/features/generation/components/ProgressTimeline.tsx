interface Props {
    progress: number;
    step: string;
}

export default function ProgressTimeline({ progress, step }: Props) {
    return (
        <div className="space-y-4">
            <div>
                <div className="flex justify-between">
                    <span>{step}</span>
                    <span>{progress}%</span>
                </div>

                <div className="mt-2 h-2 rounded bg-muted">
                    <div className="h-2 rounded bg-primary transition-all" style={{ width: `${progress}%` }} />
                </div>

            </div>
        </div>
    )
}
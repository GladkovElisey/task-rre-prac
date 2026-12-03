import { subscribe, unsubscribe } from './resources/API';
import { useEffect, useState } from 'react';

export function Effects(props: { sourceId: string }) {
    const [lastMessage, setLastMessage] = useState(-1);

    useEffect(() => {
        setLastMessage(-1);

        const handleStatusChange = (message: number) => {
            setLastMessage(message);
        };

        subscribe(props.sourceId, handleStatusChange);

        return () => {
            unsubscribe(props.sourceId, handleStatusChange);
        };
    }, [props.sourceId]);

    return (
        <div>
            {props.sourceId}: {lastMessage}
        </div>
    );
}

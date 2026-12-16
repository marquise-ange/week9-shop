
import { useEffect, useState } from "react";

export function useDelayedFlag(flag, delay = 300) {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        if (!flag) {
            setVisible(false);
            return;
        }

        const timer = setTimeout(() => {
            setVisible(true);
        }, delay);

        return () => clearTimeout(timer);
    }, [flag, delay]);

    return visible;
}

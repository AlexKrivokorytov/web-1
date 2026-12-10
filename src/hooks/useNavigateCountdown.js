import { useCallback, useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router';

export default function useNavigateCountdown() {
    const navigate = useNavigate();
    const timer = useRef(null);
    const [request, setRequest] = useState(null);
    const [secondsLeft, setSecondsLeft] = useState(null);

    const startCountdown = useCallback((seconds, to, options) => {
        setSecondsLeft(seconds);
        setRequest({ seconds, to, options });
    }, []);

    useEffect(() => {
        if (!request) return;

        let remaining = request.seconds;
        timer.current = setInterval(() => {
            remaining -= 1;
            if (remaining > 0) {
                setSecondsLeft(remaining);
                return;
            }

            clearInterval(timer.current);
            timer.current = null;
            setSecondsLeft(null);
            setRequest(null);
            navigate(request.to, request.options);
        }, 1000);

        return () => {
            clearInterval(timer.current);
            timer.current = null;
        };
    }, [navigate, request]);

    return { secondsLeft, startCountdown };
}

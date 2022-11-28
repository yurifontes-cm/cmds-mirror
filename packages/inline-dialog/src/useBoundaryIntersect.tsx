import React, {useEffect, useRef, useState} from 'react';

// works on the basis that the sticky container has top: -1px
// when it becomes sticky, part of the element goes off screen
// triggering this observer
export const useBoundaryIntersect = (): [React.RefObject<HTMLDivElement>, any] => {
    const [elementEntry, setElementEntry] = useState({});
    const elementRef = useRef<HTMLDivElement>(null);

    const observer = new IntersectionObserver(
        ([entry]: IntersectionObserverEntry[]) => {
            console.log('entry: ', entry);
            setElementEntry(entry);
        },
        {threshold: [1]}
    );

    useEffect(() => {
        if (!elementRef.current) {
            return;
        }

        observer.observe(elementRef.current);
    }, [elementRef.current]);

    useEffect(() => {
        return () => observer.disconnect();
    }, []);

    return [elementRef, elementEntry];
};

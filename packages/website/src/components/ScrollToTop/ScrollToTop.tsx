import {useEffect} from 'react';
import {HashRouter as Router, Route, Switch, useParams, useLocation, useHistory, useRouteMatch} from 'react-router-dom';

export function ScrollToTop() {
    const location = useLocation();
    const params = useParams();

    const {pathname} = location;

    useEffect(() => {
        const {topic, subtopic} = params;

        if (location.hash === '' && topic === undefined && subtopic === undefined) {
            window.scrollTo({
                top: 0,
                left: 0,
                // behavior: 'smooth',
            });
        }

        if (location.hash !== '') {
            const selection = location.hash.includes('?') ? location.hash.split('?')[0] : location.hash;
            const activeHeading = location.hash !== '' ? document.querySelector(`${selection}`) : undefined;

            if (activeHeading) {
                // i don't actually know why its 300ms, but if i make it any shorter, it does not work
                setTimeout(() => {
                    activeHeading.scrollIntoView();
                }, 300);
            }
        }
    }, [pathname]);

    return null;
}

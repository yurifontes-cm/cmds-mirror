import {useEffect} from 'react';
import {HashRouter as Router, Route, Switch, useParams, useLocation, useHistory, useRouteMatch} from 'react-router-dom';

export function ScrollToTop() {
    const location = useLocation();

    const {pathname} = location;

    useEffect(() => {
        if (location.hash === '') {
            console.log('scroll no hash');
            window.scrollTo({
                top: 0,
                left: 0,
                behavior: 'smooth',
            });
        }

        if (location.hash !== '') {
            const activeHeading = location.hash !== '' ? document.querySelector(`${location.hash}`) : undefined;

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

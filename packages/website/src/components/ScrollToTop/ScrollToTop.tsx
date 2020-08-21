import {useEffect} from 'react';
import {HashRouter as Router, Route, Switch, useParams, useLocation, useHistory, useRouteMatch} from 'react-router-dom';

export function ScrollToTop() {
    const location = useLocation();

    const {pathname} = location;

    useEffect(() => {
        if (location.hash === '') {
            window.scrollTo({
                top: 0,
                left: 0,
                behavior: 'smooth',
            });
        }
    }, [pathname]);

    return null;
}

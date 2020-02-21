import {useEffect} from 'react';
import {useLocation} from 'react-router-dom';

export function ScrollToTop({target}) {
    const {pathname} = useLocation();

    const scrollTarget = target || window;
    useEffect(() => {
        scrollTarget.scrollTo(0, 0);
    }, [pathname]);

    return null;
}

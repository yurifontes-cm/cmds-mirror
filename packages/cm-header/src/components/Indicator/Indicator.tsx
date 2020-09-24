import React, {useState, useContext, useEffect} from 'react';
import './Indicator.scss';
import {HeaderUserDataContext} from '../../HeaderUserDataContext';

const Indicator = () => {

    const [isIndicatorEnabled, setIndicatorEnabled] = useState(false);

    const storageKey = 'setup_guide_status';

    const {clientId} = useContext(HeaderUserDataContext);

    const SETUP_GUIDE_URL = `/gettingstarted/api/v1/${clientId}/status`;

    const isStatusEnabled = (status: string) => status === 'NotStarted' || status === 'InProgress'

    const isGettingStartedComplete = () => {
        const setupGuideStatus = localStorage.getItem(storageKey);

        const isStatusUnknownOrInProgress = !setupGuideStatus || isStatusEnabled(setupGuideStatus)

        if (isStatusUnknownOrInProgress) {
            return false;
        }

        return true;

    }

    useEffect(() => {
        let isMounted = true;

        if (!isGettingStartedComplete()) {
            fetch(SETUP_GUIDE_URL)
            .then(response => {
                if (!response.ok) {
                    throw Error(response.statusText);
                }

                return response.json();
            })
            .then(body => {
                if (body.status === undefined) {
                    return;
                }

                const isEnabled = isStatusEnabled(body.status);

                // we have a body status we need to check here
                if (isMounted) {
                    setIndicatorEnabled(isEnabled);
                }

                try {
                    localStorage.setItem(storageKey, body.status);
                } catch(e) {
                    // swallow the error
                }

            })
            .catch((error) => {
                console.error(error);
            });
        };

        return () => { isMounted = false;}
    }, []);

return (<span
    style={{
    display: isIndicatorEnabled ? '' : 'none',
}} className="cmds-header-indicator js-setupguide-menu qa-indicator" />);
};

export {Indicator};

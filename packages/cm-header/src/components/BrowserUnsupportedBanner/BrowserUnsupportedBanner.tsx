import React from 'react';
import './BrowserUnsupportedBanner.scss';

const BrowserUnsupportedBanner = () => {

    const isSupportedBrowser = window.CSS && window.CSS.supports('display: flow-root');

    return isSupportedBrowser ? <React.Fragment /> : (
        <div className="cmds-browser-unsupported-banner">
            <div>
                <p>
                    We no longer support this browser. For a faster &amp; more secure experience, upgrade to one of our{' '}
                    <a style={{color: 'white'}} href="https://help.createsend.com/system-requirements">
                        supported browsers
                    </a>
                </p>
            </div>
        </div>
    );
};

export {BrowserUnsupportedBanner};
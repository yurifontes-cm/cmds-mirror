import React, {useEffect} from 'react';

interface BrowserSupportProps {
    featureTests?: boolean[];
}

const BrowserSupport = ({featureTests = []}: BrowserSupportProps) => {

    // base set of feature tests that will work for the browser support we need
    // as of 28 May 2021.
    const baseFeatureTests = window.CSS &&
        window.CSS.supports('(display: flow-root) and (display: grid)') &&
        'ResizeObserver' in window &&
        'IntersectionObserver' in window &&
        'AbortController' in window

    const hasNoSupport = featureTests.some((test) => {
        return !test;
    });

    const shouldShowBanner = !baseFeatureTests || hasNoSupport;

    return shouldShowBanner ? (
        <div
            style={{
                fontSize: '12px',
                display: 'flex',
                padding: '8px',
                backgroundColor: '#434d5d',
                marginBottom: '1px',
                color: '#fff',
                width: '100%',
                borderBottom: '1px solid #ddd',
                alignItems: 'center',
                justifyContent: 'center',
            }}>
            <div>
                <p>
                    We no longer support this browser version. For a faster &amp; more secure experience, upgrade to one of our{' '}
                    <a style={{color: 'white'}} href="https://help.createsend.com/system-requirements">
                        supported browsers
                    </a>
                </p>
            </div>
        </div>
    ) : null;
};

export {BrowserSupport};

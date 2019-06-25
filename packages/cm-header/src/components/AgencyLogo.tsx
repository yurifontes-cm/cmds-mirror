import React from 'react';
import './agency-logo.scss';

interface AgencyLogoProps {
    logoUrl?: string;
    siteName?: string;
}

const AgencyLogo = ({logoUrl, siteName}: AgencyLogoProps) => {
    const {protocol, port, hostname, origin} = window.location;

    const isCreateSend = hostname.includes('createsend.com');

    const isLocal = port !== '';

    const nonCreatesendBaseUrl = isLocal
        ? 'https://img.deploycreatesend.com'
        : origin;

    const baseUrl = isCreateSend
        ? `${protocol}//img.${hostname.includes('deploycreatesend.com') ? 'deploycreatesend' : 'createsend1'}.com`
        : `${nonCreatesendBaseUrl}`;

    const qualifiedSrc = (logoUrl && logoUrl.startsWith('http')) || !logoUrl ? logoUrl : `${baseUrl}${logoUrl}`;

    return (
        <a aria-label="home" className="c-site-logo cmds-header__agency-logo" href="/admin/" rel="home">
            {qualifiedSrc ? (
                <img
                    alt={`${siteName} logo`}
                    className="cmds-header__agency-logo-image qa-agency-logo"
                    height="76"
                    src={qualifiedSrc}
                    width="76"
                />
            ) : (
                <strong className="cmds-header__site-name qa-site-header-site-name">{siteName}</strong>
            )}
        </a>
    );
};

export {AgencyLogo};

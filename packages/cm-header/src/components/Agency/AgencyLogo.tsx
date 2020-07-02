import React from 'react';
import './AgencyLogo.scss';

interface AgencyLogoProps {
    logoUrl?: string;
    siteName?: string;
}

const AgencyLogo = ({logoUrl, siteName}: AgencyLogoProps) => {
    const {protocol, hostname, origin} = window.location;

    const baseUrl = hostname.includes('.createsend.com') ? `${protocol}//img.createsend1.com` : origin;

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

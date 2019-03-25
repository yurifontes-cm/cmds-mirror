import React, {PureComponent} from 'react';
import {CDN_LOCATION} from '../CmHeader.constants';

interface Props {
    logoUrl?: string;
    siteName?: string;
}

class AgencyLogo extends PureComponent<Props, {}> {
    render() {
        const {logoUrl, siteName} = this.props;
        const qualifiedSrc = (logoUrl && logoUrl.startsWith('http')) || !logoUrl ? logoUrl : `${CDN_LOCATION}${logoUrl}`;

        return (
            <a className="c-site-logo cmds-header__agency-logo"
                href="/admin/"
                rel="home">
                {qualifiedSrc ? (
                    <img
                        alt={`${siteName} logo`}
                        className="c-site-logo__image c-site-logo__image--agency qa-agency-logo"
                        height="76"
                        src={qualifiedSrc}
                        width="76"
                    />
                ) : (
                    <strong className="cmds-header__site-name qa-site-header-site-name">{siteName}</strong>
                )}
            </a>
        );
    }
}

export {AgencyLogo};

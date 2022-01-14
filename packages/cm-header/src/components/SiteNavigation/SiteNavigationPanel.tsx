import React from 'react';
import classNames from 'classnames';
import './SiteNavigationPanel.scss';

interface Props {
    children: React.ReactNode;
    isAgencyClient: boolean;
}

const SiteNavigationPanel = ({children, isAgencyClient}: Props) => {
    return (
        <div
            className={classNames({
                'cmds-site-navigation-panel': true,
                'qa-site-navigation-panel': true,
            })}>
            <div className="cmds-header__inner">
                <div
                    className={classNames({
                        'cmds-header__inner-agency-offset': isAgencyClient,
                    })}>
                    <div className="cmds-site-navigation-panel__inner">{children}</div>
                </div>
            </div>
        </div>
    );
};

export {SiteNavigationPanel};

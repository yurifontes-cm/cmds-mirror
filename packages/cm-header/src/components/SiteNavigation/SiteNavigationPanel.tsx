import React from 'react';
import classNames from 'classnames';

interface Props {
    children: React.ReactNode;
    isAgencyClient: boolean;
}

const SiteNavigationPanel = ({children, isAgencyClient}: Props) => {

        return (
            <div
                className={classNames({
                    'cmds-header__site-navigation-panel': true,
                    'qa-site-navigation-panel': true,
                })}
            >
                <div className="cmds-header__inner">
                    <div
                        className={classNames({
                            'cmds-header__inner-agency-offset': isAgencyClient,
                        })}
                    >
                        <div className="cmds-header__site-navigation-panel-inner">
                            {children}
                        </div>
                    </div>
                </div>
            </div>
        );
    }

export {SiteNavigationPanel};

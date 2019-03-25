import React, {PureComponent} from 'react';
import classNames from 'classnames';

interface Props {
    children: React.ReactNode;
    isAgencyClient: boolean;
}

class SiteNavigationPanel extends PureComponent<Props> {
    render() {
        const {children, isAgencyClient} = this.props;

        return (
            <div
                className={classNames({
                    'cmds-header__site-navigation-panel': true,
                    'c-site-header__agency-client': isAgencyClient,
                    'c-site-header__direct-agency-client': true,
                    'qa-site-navigation-panel': true
                })}
            >
                <div className="cmds-header__inner">
                    <div
                        className={classNames({
                            'cmds-header__inner-agency-offset': isAgencyClient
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
}

export {SiteNavigationPanel};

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
                    'c-site-header__agency-client': isAgencyClient,
                    'c-site-header__direct-agency-client': true,
                    'qa-site-navigation-panel': true,
                })}
            >
                <div className="l-container">
                    <div className="c-site-header__offset">
                        <div className="l-grid l-grid--space-between l-grid--align-middle">{children}</div>
                    </div>
                </div>
            </div>
        );
    }
}

export {SiteNavigationPanel};

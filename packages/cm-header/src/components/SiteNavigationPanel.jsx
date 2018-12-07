import React, {PureComponent} from 'react';
import classNames from 'classnames';
import {ACCOUNT_TYPES} from '../CmHeader.constants';

class SiteNavigationPanel extends PureComponent {
    render() {
        const {children, accountType} = this.props;

        return (
            <div
                className={classNames({
                    'c-site-header__agency-client': accountType === ACCOUNT_TYPES.agency,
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

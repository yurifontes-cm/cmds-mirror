import React from 'react';
import {Link} from 'react-router-dom';
import {Divider} from '@cmds/divider';
import {Spacing} from '@cmds/spacing';
import './walkthrough-navigation.scss';

interface WalkthroughNavigationProps {
    to?: string;
    toTitle?: string;
    from?: string;
    fromTitle?: string;
}

const WalkthroughNavigation = ({to, from, toTitle, fromTitle}: WalkthroughNavigationProps) => {
    return (
        <div style={{'maxWidth': '1000px', margin: '0 auto'}}>
            <Divider />
            <Spacing topSize="large" bottomSize="large">
                <nav style={{display: 'flex', justifyContent: 'space-between', width: '100%'}}>
                    {Boolean(from) && (
                        <div>
                            <p>Previous step</p>
                            <p className="c-walkthrough__navigation-item">
                                <Link to={from}>{fromTitle}</Link>
                            </p>
                        </div>
                    )}
                    {Boolean(to) && (
                        <div>
                            <p style={{textAlign: 'right'}}>Next step</p>
                            <p className="c-walkthrough__navigation-item">
                                <Link to={to}>
                                    {toTitle}
                                </Link>
                            </p>
                        </div>
                    )}
                </nav>
            </Spacing>
        </div>
    );
};

export {WalkthroughNavigation};

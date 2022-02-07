import React from 'react';
import './ABTestIcon.scss';

const ABTestIcon = () => {
    return (
        <div className="c-ab-test-icon">
            <span className="cmds-g-visuallyhidden">A/B test campaign</span>
            <div aria-hidden="true" className="c-ab-test-icon__inner">
                <span />
                <span />
            </div>
        </div>
    );
};

export {ABTestIcon};

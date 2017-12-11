import React from 'react';
import '../src/index.scss';

const BackgroundElement = ({bgcolor = '#666', color = '#fff', children}) => <div style={{backgroundColor: bgcolor, color}}>{children}</div>;

const BorderElement = ({color = '#666', children}) => (
    <div style={{border: `1px solid ${color}`, backgroundColor: '#fff', color}}>{children}</div>
);

const SpacingAuto = () => (
    <div>
        <div>
            <h3>Auto</h3>
            <div className="cmds-spacing--auto">
                <BackgroundElement>Spacing Auto</BackgroundElement>
                <BackgroundElement>Spacing Auto</BackgroundElement>
                <BackgroundElement>Spacing Auto</BackgroundElement>
                <BackgroundElement>Spacing Auto</BackgroundElement>
                <BackgroundElement>Spacing Auto</BackgroundElement>
                <BackgroundElement>Spacing Auto</BackgroundElement>
                <BackgroundElement>Spacing Auto</BackgroundElement>
            </div>
        </div>
        <div>
            <h3>Auto large</h3>
            <div className="cmds-spacing--auto-large">
                <BackgroundElement>Spacing Auto</BackgroundElement>
                <BackgroundElement>Spacing Auto</BackgroundElement>
                <BackgroundElement>Spacing Auto</BackgroundElement>
                <BackgroundElement>Spacing Auto</BackgroundElement>
                <BackgroundElement>Spacing Auto</BackgroundElement>
                <BackgroundElement>Spacing Auto</BackgroundElement>
                <BackgroundElement>Spacing Auto</BackgroundElement>
            </div>
        </div>
    </div>
);

export {SpacingAuto};

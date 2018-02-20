import React from 'react';
import '../src/index.scss';

const BackgroundElement = ({bgcolor = '#666', color = '#fff', children}) => <div style={{backgroundColor: bgcolor, color}}>{children}</div>;

const BorderElement = ({color = '#666', children}) => (
    <div style={{border: `1px solid ${color}`, backgroundColor: '#fff', color}}>{children}</div>
);

const SpacingInner = () => (
    <div className="cmds-spacing--auto">
        <BackgroundElement>
            <div className="cmds-spacing--inner-x-small">
                <BorderElement>Inner x-small</BorderElement>
            </div>
        </BackgroundElement>

        <BackgroundElement>
            <div className="cmds-spacing--inner-small">
                <BorderElement>Inner small</BorderElement>
            </div>
        </BackgroundElement>

        <BackgroundElement>
            <div className="cmds-spacing--inner">
                <BorderElement>Inner (base)</BorderElement>
            </div>
        </BackgroundElement>

        <BackgroundElement>
            <div className="cmds-spacing--inner-large">
                <BorderElement>Inner large</BorderElement>
            </div>
        </BackgroundElement>

        <BackgroundElement>
            <div className="cmds-spacing--inner-x-large">
                <BorderElement>Inner x-large</BorderElement>
            </div>
        </BackgroundElement>

        <BackgroundElement>
            <div className="cmds-spacing--inner-2x-large">
                <BorderElement>Inner 2x-large</BorderElement>
            </div>
        </BackgroundElement>

        <BackgroundElement>
            <div className="cmds-spacing--inner-3x-large">
                <BorderElement>Inner 3x-large</BorderElement>
            </div>
        </BackgroundElement>

        <BackgroundElement>
            <div className="cmds-spacing--inner-4x-large">
                <BorderElement>Inner 4x-large</BorderElement>
            </div>
        </BackgroundElement>

        <BackgroundElement>
            <div className="cmds-spacing--inner-5x-large">
                <BorderElement>Inner 5x-large</BorderElement>
            </div>
        </BackgroundElement>
    </div>
);

export {SpacingInner};

import React from 'react';
import '../src/index.scss';

const BackgroundElement = ({bgcolor = '#666', color = '#fff', children}) => <div style={{backgroundColor: bgcolor, color}}>{children}</div>;

const BorderElement = ({color = '#666', children}) => (
    <div style={{border: `1px solid ${color}`, backgroundColor: '#fff', color}}>{children}</div>
);

const SpacingOuter = () => (
    <div>
        <div>
            <h3>X-Small</h3>
            <div className="cmds-spacing--outer-x-small">
                <BackgroundElement>Outer Spacing x small</BackgroundElement>
            </div>
            <div className="cmds-spacing--outer-x-small">
                <BackgroundElement>Outer Spacing x small</BackgroundElement>
            </div>
            <div className="cmds-spacing--outer-x-small">
                <BackgroundElement>Outer Spacing x small</BackgroundElement>
            </div>
        </div>
        <div>
            <h3>Small</h3>
            <div className="cmds-spacing--outer-small">
                <BackgroundElement>Outer Spacing small</BackgroundElement>
            </div>
            <div className="cmds-spacing--outer-small">
                <BackgroundElement>Outer Spacing small</BackgroundElement>
            </div>
            <div className="cmds-spacing--outer-small">
                <BackgroundElement>Outer Spacing small</BackgroundElement>
            </div>
        </div>
        <div>
            <h3>Base</h3>
            <div className="cmds-spacing--outer">
                <BackgroundElement>Outer Spacing (base)</BackgroundElement>
            </div>
            <div className="cmds-spacing--outer">
                <BackgroundElement>Outer Spacing (base)</BackgroundElement>
            </div>
            <div className="cmds-spacing--outer">
                <BackgroundElement>Outer Spacing (base)</BackgroundElement>
            </div>
        </div>
        <div>
            <h3>Large</h3>
            <div className="cmds-spacing--outer-large">
                <BackgroundElement>Outer Spacing large</BackgroundElement>
            </div>
            <div className="cmds-spacing--outer-large">
                <BackgroundElement>Outer Spacing large</BackgroundElement>
            </div>
            <div className="cmds-spacing--outer-large">
                <BackgroundElement>Outer Spacing large</BackgroundElement>
            </div>
        </div>

        <div>
            <h3>X-Large</h3>
            <div className="cmds-spacing--outer-x-large">
                <BackgroundElement>Outer Spacing x-large</BackgroundElement>
            </div>
            <div className="cmds-spacing--outer-x-large">
                <BackgroundElement>Outer Spacing x-large</BackgroundElement>
            </div>
            <div className="cmds-spacing--outer-x-large">
                <BackgroundElement>Outer Spacing x-large</BackgroundElement>
            </div>
        </div>

        <div>
            <h3>2X-Large</h3>
            <div className="cmds-spacing--outer-2x-large">
                <BackgroundElement>Outer Spacing 2x-large</BackgroundElement>
            </div>
            <div className="cmds-spacing--outer-2x-large">
                <BackgroundElement>Outer Spacing 2x-large</BackgroundElement>
            </div>
            <div className="cmds-spacing--outer-2x-large">
                <BackgroundElement>Outer Spacing 2x-large</BackgroundElement>
            </div>
        </div>

        <div>
            <h3>3X-Large</h3>
            <div className="cmds-spacing--outer-3x-large">
                <BackgroundElement>Outer Spacing 3x-large</BackgroundElement>
            </div>
            <div className="cmds-spacing--outer-3x-large">
                <BackgroundElement>Outer Spacing 3x-large</BackgroundElement>
            </div>
            <div className="cmds-spacing--outer-3x-large">
                <BackgroundElement>Outer Spacing 3x-large</BackgroundElement>
            </div>
        </div>

        <div>
            <h3>4X-Large</h3>
            <div className="cmds-spacing--outer-4x-large">
                <BackgroundElement>Outer Spacing 4x-large</BackgroundElement>
            </div>
            <div className="cmds-spacing--outer-4x-large">
                <BackgroundElement>Outer Spacing 4x-large</BackgroundElement>
            </div>
            <div className="cmds-spacing--outer-4x-large">
                <BackgroundElement>Outer Spacing 4x-large</BackgroundElement>
            </div>
        </div>

        <div>
            <h3>4X-Large</h3>
            <div className="cmds-spacing--outer-4x-large">
                <BackgroundElement>Outer Spacing 4x-large</BackgroundElement>
            </div>
            <div className="cmds-spacing--outer-4x-large">
                <BackgroundElement>Outer Spacing 4x-large</BackgroundElement>
            </div>
            <div className="cmds-spacing--outer-4x-large">
                <BackgroundElement>Outer Spacing 4x-large</BackgroundElement>
            </div>
        </div>

        <div>
            <h3>5X-Large</h3>
            <div className="cmds-spacing--outer-5x-large">
                <BackgroundElement>Outer Spacing 5x-large</BackgroundElement>
            </div>
            <div className="cmds-spacing--outer-5x-large">
                <BackgroundElement>Outer Spacing 5x-large</BackgroundElement>
            </div>
            <div className="cmds-spacing--outer-5x-large">
                <BackgroundElement>Outer Spacing 5x-large</BackgroundElement>
            </div>
        </div>
    </div>
);

export {SpacingOuter};

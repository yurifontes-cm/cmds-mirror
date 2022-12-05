import React from 'react';
import {Spacing} from '../../../components/Spacing';
import {LayoutExample} from '../../../components/LayoutExample';

const VisualComponents = () => {
    return (
        <React.Fragment>
            <h3>Components example</h3>
            <p>
                The component classes are to shim old pages without access to React.
            </p>
            <LayoutExample>
                <div style={{display: 'flex', gap: '8px', padding: '1rem'}}>
                <button className="cmds-g-button cmds-g-button--primary">Create campaign</button>
                <button disabled={true} className="cmds-g-button cmds-g-button--primary">Create campaign</button>
                <button className="cmds-g-button cmds-g-button--secondary">Export</button>
                <button disabled={true} className="cmds-g-button cmds-g-button--secondary">Export</button>

                <button className="cmds-g-button cmds-g-button--primary">
                    <span className="cmds-g-button__inner">
                        <span className="cmds-g-button__text">Define details</span>
                        <svg aria-hidden="true" className="cmds-g-icon cmds-g-icon--size-16" fill="currentColor" viewBox="0 0 14 12">
                            <path
                                d="M8.59 0L7.212 1.38 10.666 5H1.003C.45 5 0 5.444 0 6c0 .552.445 1 1.003 1h9.663l-3.454 3.622L8.59 12l5.17-5.42c.32-.336.32-.823 0-1.158L8.59 0z"
                                fill-rule="evenodd"></path>
                        </svg>
                    </span>
                </button>
                <button className="cmds-g-button cmds-g-button--secondary">
                    <span className="cmds-g-button__inner">
                        <span className="cmds-g-button__text">Define details</span>
                        <svg aria-hidden="true" className="cmds-g-icon cmds-g-icon--size-16" fill="currentColor" viewBox="0 0 14 12">
                            <path
                                d="M8.59 0L7.212 1.38 10.666 5H1.003C.45 5 0 5.444 0 6c0 .552.445 1 1.003 1h9.663l-3.454 3.622L8.59 12l5.17-5.42c.32-.336.32-.823 0-1.158L8.59 0z"
                                fill-rule="evenodd"></path>
                        </svg>
                    </span>
            </button>
                </div>
            </LayoutExample>
        </React.Fragment>
    );
};

export {VisualComponents};

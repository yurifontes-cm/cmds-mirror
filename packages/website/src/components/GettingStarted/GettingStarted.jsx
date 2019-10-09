import React from 'react';
import {Spacing} from '@cmds/spacing';
import {Feedback} from '~components/Feedback';

const GettingStarted = () => {
    return (
        <div className="c-content">
            <Spacing outsideSize="xx-large">
                <Spacing childrenSize="base">
                    <div className="cmds-grid cmds-grid--fluid cmds-grid--v-center cmds-grid--gutter-h">
                        <div className="cmds-grid__item">
                            <h1 className="doc-h1">Getting started</h1>
                        </div>
                        <div className="cmds-grid__item cmds-grid--split">
                            <Feedback componentName="GettingStarted" />
                        </div>
                    </div>
                    <p className="doc-shortdesc">A guide to getting familiar with using CMDS.</p>
                </Spacing>
            </Spacing>
            <div className="c-section">
            </div>
        </div>
    );
}

export {GettingStarted};

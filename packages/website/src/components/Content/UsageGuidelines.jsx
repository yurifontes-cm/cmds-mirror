import React from 'react';
import {Spacing} from '@cmds/spacing';
import {guidelinesRegister} from '~components/Guidelines';

const UsageGuidelines = (data) => {

    const {name} = data;
    const ComponentGuidelines = guidelinesRegister[name];

    return (
        <React.Fragment>
            {guidelinesRegister[name] && (
                <div className="doc-usage">
                    <Spacing childrenSize="base">
                        <h2 className="cmds-heading-headline--large">
                            <span role="img" aria-label="Information icon" aria-hidden="false">ℹ️</span> Usage guidelines
                        </h2>
                        <ComponentGuidelines />
                    </Spacing>
                </div>
            )}
        </React.Fragment>
    );
};

export {UsageGuidelines};
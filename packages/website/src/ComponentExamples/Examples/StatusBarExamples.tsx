import React from 'react';
import {InteractiveExample} from '../Content/InteractiveExample';
import {StatusBar} from '@cmds/status-bar';
import {Spacing} from '@cmds/spacing';

const StatusBarExampleWrapper = ({level}) => {
    return (
        <React.Fragment>
            <Spacing childrenSize="base">
                <div className="cmds-g-layout-grouping" style={{alignItems: 'start', width: '300px'}}>
                    <StatusBar level={level} />
                </div>
            </Spacing>
        </React.Fragment>
    );
};

const StatusBarExamplePreview = ({componentProps}) => {
    return <StatusBarExampleWrapper {...componentProps} />;
};

const StatusBarExamples = () => (
    <InteractiveExample
        id="status-bar"
        defaultProps={{
            level: 1,
        }}
        attributesData={{
            Attributes: [
                {
                    type: 'select',
                    propName: 'level',
                    value: 1,
                    displayName: '1',
                },
                {
                    type: 'select',
                    propName: 'level',
                    value: 2,
                    displayName: '2',
                },
                {
                    type: 'select',
                    propName: 'level',
                    value: 3,
                    displayName: '3',
                },
            ],
        }}
        component={(componentProps) => <StatusBarExamplePreview {...componentProps} />}
        code={`<StatusBar level={1} />`}
    />
);

export {StatusBarExamples};

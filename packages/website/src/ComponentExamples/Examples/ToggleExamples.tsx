import React, {Component, useState} from 'react';
import {InteractiveExample} from '../Content/InteractiveExample';
import {Spacing} from '@cmds/spacing';
import {Toggle} from '@cmds/toggle';
import {generateCodeSample, getPropsFromQueryString, setQueryFromState} from './exampleHelpers';

interface ComponentProps {
    [key: string]: any;
}

const ToggleExamplePreview = ({componentProps}: ComponentProps) => {
    const {hideLabel, disabled, isDelayed} = componentProps;

    const [isActive, setActive] = useState(false);

    const handleClick = (event) => {
        event.preventDefault();
        setTimeout(() => {
            setActive(!isActive);
        }, 5000);
    };

    return (
        <div className="doc-example-config">
            <Toggle
                checked={isDelayed ? isActive : null}
                name="toggle"
                id="toggle-example-config-preview"
                label="Email notifications for updates"
                hideLabel={hideLabel}
                disabled={disabled}
                onChange={() => {
                    console.log('Toggle clicked');
                }}
                onClick={isDelayed && handleClick}
            />
        </div>
    );
};

const ToggleExamples = () => {
    const [stateProps, onSetStateProps] = useState({});

    const codeSampleConfig = {
        componentName: `Toggle`,
        defaultProperties: `id="toggle-email-notification"
                                     label="Email notifications for updates"
                                     onChange={() => { console.log('Toggle clicked') }}`,
        implicitProperties: {
            hideLabel: false,
            disabled: false,
            onClick: false,
        },
        conditionalProperties: {
            hideLabel: {
                true: {
                    hideLabel: 'true',
                },
            },
            disabled: {
                true: {
                    disabled: 'true',
                },
            },
            onClick: {
                true: {
                    onClick: `() => { console.log('Supply your own timeout function for onClick event') }`,
                },
            },
        },
        properties: {
            hideLabel: {
                type: 'boolean',
                disabledBy: {
                    isLabelHidden: [false],
                },
            },
            disabled: {
                type: 'boolean',
                disabledBy: {},
            },
            onClick: {
                type: 'function',
                disabledBy: {
                    disabled: [true],
                },
            },
        },
    };

    const codeSample = generateCodeSample(codeSampleConfig, stateProps);

    return (
        <React.Fragment>
            <Spacing below="large">
                <InteractiveExample
                    onPropChange={(change) => onSetStateProps(change)}
                    id="toggleex"
                    defaultProps={{}}
                    attributesData={{
                        Attributes: [
                            {
                                type: 'boolean',
                                propName: 'hideLabel',
                                value: false,
                                displayName: 'Hide label',
                            },
                            {
                                type: 'boolean',
                                propName: 'disabled',
                                value: false,
                                displayName: 'Disabled',
                            },
                            {
                                type: 'boolean',
                                propName: 'isDelayed',
                                value: false,
                                displayName: 'Many second delay (will turn off first)',
                            },
                        ],
                    }}
                    component={(componentProps) => <ToggleExamplePreview {...componentProps} />}
                    code={codeSample}
                />
            </Spacing>
        </React.Fragment>
    );
};

export {ToggleExamples};

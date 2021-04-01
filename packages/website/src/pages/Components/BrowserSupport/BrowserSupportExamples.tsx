import React, {useState, useEffect} from 'react';
import {getPropsFromQueryString, setQueryFromState} from '../../../utils';
// import { BrowserSupport } from '@cmds/browser-support';
import {AddIcon, CloseCircleIcon} from '@cmds/icon';
import {ExampleControls} from '../../../components/ExampleControls';
import {ExampleRender} from '../../../components/ExampleRender';
import {ExampleCode} from '../../../components/ExampleCode';
import {ConditionalProperty} from '../../../components/ExampleCode/ExampleCode';
import {Resizable} from 're-resizable';
import {BrowserSupport} from '@cmds/browser-support';

/**
 * 1. The rules for controls, code generation also uses these to figure out what to do.
 */
const controls = [
    {
        name: 'Variants',
        id: 'attributes',
        type: 'options',
        values: [
            {
                name: 'Browser not supported',
                id: 'hasNoSupport',
            },
            {
                name: 'Custom feature tests',
                id: 'hasCustomTests',
            },
        ],
    },
];

export const BrowserSupportExamples = () => {
    const [exampleState, setExampleState] = useState<any>({
        hasNoSupport: false,
    });

    useEffect(() => {
        const queryProps = getPropsFromQueryString();

        const allowedProps = controls.reduce((acc, curr) => {
            if (curr.type === 'options') {
                const propsSet = curr.values.map((value) => {
                    return value.id;
                });

                return [...acc, ...propsSet];
            }

            const allowedProp = curr.id;

            return [...acc, allowedProp];
        }, []);

        const queryState = allowedProps.reduce((acc, curr) => {
            const propValue = queryProps[curr];

            if (propValue === undefined) {
                return {...acc};
            }

            return {
                ...acc,
                [curr]: propValue,
            };
        }, {});

        setExampleState({
            ...exampleState,
            ...queryState,
        });
    }, []);

    useEffect(() => {
        setQueryFromState({
            state: exampleState,
            filterKeys: ['errorMessage', 'label', 'placeholderText', 'description', 'placeholder'],
        });
        // any time exampleState changes, change the url
    }, [exampleState]);

    const panelLayoutStyle = {
        display: 'grid',
        gridTemplateColumns: '1fr 250px',
    };

    const resizeSettings = {
        top: false,
        right: true,
        left: true,
        bottom: false,
    };

    const resizeDefaultSize = {
        width: '100%',
        height: 'auto',
    };

    const mappedOptions = {};

    const aspectRatioTest = exampleState.hasCustomTests ? !CSS.supports('aspect-ratio: 1/1') : false;

    return (
        <div>
            <div className="cmds-docs-example-panel">
                <div style={panelLayoutStyle}>
                    <ExampleRender
                        isFullWidth={true}
                        componentSlot={
                            <Resizable
                                bounds="parent"
                                maxWidth="100%"
                                minWidth={400}
                                enable={resizeSettings}
                                defaultSize={resizeDefaultSize}>
                                <div>
                                    <BrowserSupport featureTests={[exampleState.hasNoSupport, aspectRatioTest]} />
                                </div>
                            </Resizable>
                        }
                    />
                    <ExampleControls
                        exampleState={exampleState}
                        controls={controls}
                        onChangeExampleState={(newState) => {
                            setExampleState(newState);
                        }}
                    />
                </div>
            </div>
            <ExampleCode
                hiddenProps={['isDismissible']}
                name="BrowserSupport"
                exampleState={exampleState}
                controls={controls}
                conditionalProperties={[]}
                mappedOptions={mappedOptions}
                overrideOutput={`
import {BrowserSupport} from '@cmds/browser-support';

const BrowserSupportBanner = () => {

    return (
        <BrowserSupport ${exampleState.hasCustomTests ? `featureTests={[!CSS.supports('aspect-ratio: 1/1')]}` : ``} />
    );
}

`}
            />
        </div>
    );
};

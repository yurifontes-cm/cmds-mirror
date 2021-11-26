import React, {useState, useEffect} from 'react';
import classNames from 'classnames';
import {getPropsFromQueryString, setQueryFromState} from '../../../utils';
import {Snackbar, SnackbarWrapper} from '@cmds/snackbar';
import {Button} from '@cmds/button';
import {LineTickIcon, LoaderIcon, WarningIcon} from '@cmds/icon';
import {ExampleControls} from '../../../components/ExampleControls';
import {ExampleRender} from '../../../components/ExampleRender';
import {ExampleCode} from '../../../components/ExampleCode';
import {ConditionalProperty} from '../../../components/ExampleCode/ExampleCode';
import './SnackbarPreview.css';

/**
 * 1. The rules for controls, code generation also uses these to figure out what to do.
 */
const controls = [
    {
        name: 'Composition',
        id: 'composition',
        type: 'union',
        values: [
            {
                name: 'Component',
                id: 'snackbar',
            },
            {
                name: 'Positioned (SnackbarWrapper)',
                id: 'snackbar-wrapper',
            },
        ],
    },
    {
        name: 'Type',
        id: 'type',
        type: 'union',
        values: [
            {
                name: 'Interactive',
                id: 'interactive',
            },
            {
                name: 'Fade after 2s delay',
                id: 'fade',
            },
        ],
    },
    {
        name: 'Attributes',
        id: 'attributes',
        type: 'options',
        values: [
            {
                name: 'Icon',
                id: 'hasIcon',
            },
            {
                name: 'Action',
                id: 'hasAction',
            },
        ],
    },
];

export const SnackbarExamples = () => {
    const [exampleState, setExampleState] = useState<any>({
        composition: 'snackbar',
        hasAction: true,
        hasIcon: true,
        type: 'interactive',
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
        gridTemplateColumns: '1fr 250px'
    }

    const mappedOptions = {}

    const [isSnackbarActive, setSnackbarActive] = useState(true);
    const [isSnackbarLoading, setSnackbarLoading] = useState(false);
    const [isSnackbarSaved, setSnackbarSaved] = useState(false);
    const [isFading, setFading] = useState(false);

    const resetExample = () => {
        setSnackbarActive(true);
        setFading(false);
        setSnackbarSaved(false);
    }

    useEffect(() => {
        resetExample();
        if (exampleState.type === 'fade') {
            const fadeSnackbar = setTimeout(() => {
                setFading(true);
            }, 2000);
            const removeSnackbar = setTimeout(() => {
                setSnackbarActive(false);
            }, 2500);
            return () => {
                clearTimeout(fadeSnackbar);
                clearTimeout(removeSnackbar);
            };
        }
    }, [exampleState]);

    const shouldShowAction = exampleState.hasAction && !isSnackbarLoading && !isSnackbarSaved;

    const showSnackbarIcon = () => {
        if (isSnackbarLoading) {
            return <LoaderIcon />;
        } else if (isSnackbarSaved) {
            return <LineTickIcon />;
        } else {
            return <WarningIcon size="base" />;
        }
    }

    const showSnackbarText = () => {
        if (isSnackbarLoading) {
            return 'Saving changes';
        } else if (isSnackbarSaved) {
            return 'Changes saved';
        } else {
            return 'An error occurred while saving changes';
        }
    }

    const retrySnackbar = () => {
        setSnackbarLoading(true);

        const stopLoadingSnackbar = setTimeout(() => {
            setSnackbarLoading(false);
            setSnackbarSaved(true);
        }, 2000);

        const fadeSnackbar = setTimeout(() => {
            setFading(true);
        }, 3500);

        const removeSnackbar = setTimeout(() => {
            setSnackbarActive(false);
        }, 4000);

        return () => {
            clearTimeout(stopLoadingSnackbar);
            clearTimeout(fadeSnackbar);
            clearTimeout(removeSnackbar);
        };
    }

    const showSnackbar = (
        <div
            className={classNames({
                'c-example-preview': true,
                'c-example-preview--is-fading': isFading,
            })}
        >
            <Snackbar
                id="example"
                iconSlot={exampleState.hasIcon && showSnackbarIcon()}
                action={shouldShowAction && {
                    onClick: () => retrySnackbar(),
                    buttonText: 'Retry',
                }}
            >
                {showSnackbarText()}
            </Snackbar>
        </div>
    );

    const snackbarCodeOutput = {
        'snackbar': `<Snackbar
            id="example-error"${exampleState.hasIcon ? `
            iconSlot={<WarningIcon />}` : ''} ${exampleState.hasAction ? `
            action={{
                onClick: () => {},
                buttonText: 'Retry',
            }}` : ''}
        >
            An error occurred while saving changes
        </Snackbar>`,
        'snackbar-wrapper': `<SnackbarWrapper>
            <Snackbar
                id="example-error"${exampleState.hasIcon ? `
                iconSlot={<WarningIcon />}` : ''} ${exampleState.hasAction ? `
                action={{
                    onClick: () => {},
                    buttonText: 'Retry',
                }}` : ''}
            >
                An error occurred while saving changes
            </Snackbar>
        </SnackbarWrapper>`,
    }

    return (
        <div>
            <div className="cmds-docs-example-panel">
                <div style={panelLayoutStyle}>
                    <ExampleRender
                        isResizable={true}
                        isFullWidth={true}
                        componentSlot={
                            <div style={{display: 'flex', flexDirection: 'column', justifyContent: 'center', height: '100%'}}>
                                <p style={{marginBottom: '1rem', textAlign: 'center'}}>
                                    {exampleState.type === 'interactive'
                                        ? 'Click “Retry” in the Snackbar to watch the interaction'
                                        : 'The Snackbar will start to fade and disappear after 2 seconds; refresh to view again'
                                    }
                                </p>
                                {!isSnackbarActive && exampleState.type === 'interactive' &&
                                    <div className="cmds-g-layout-horizontal-center">
                                        <Button
                                            appearance="secondary"
                                            size="small"
                                            onClick={() => {
                                                setSnackbarActive(true);
                                                setFading(false);
                                                setSnackbarSaved(false);
                                            }}
                                        >
                                            Show the Snackbar again
                                        </Button>
                                    </div>
                                }
                                {exampleState.composition === 'snackbar-wrapper' ?
                                    <SnackbarWrapper>
                                        {isSnackbarActive && showSnackbar}
                                    </SnackbarWrapper>
                                :
                                isSnackbarActive &&
                                    <div className="cmds-g-layout-horizontal-center">
                                        {showSnackbar}
                                    </div>
                                }
                            </div>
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
                name="Snackbar"
                exampleState={exampleState}
                controls={controls}
                conditionalProperties={[]}
                mappedOptions={mappedOptions}
                overrideOutput={`import React, {useState} from 'react';
import {Snackbar${exampleState.composition === 'snackbar-wrapper' ? `, SnackbarWrapper` : ''}} from '@cmds/snackbar';

const Example = () => {
    return (
        ${snackbarCodeOutput[exampleState.composition]}
    );
}

export {Example};`}
            />
        </div>
    );
};

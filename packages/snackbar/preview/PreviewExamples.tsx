import React, {useState, useEffect, useRef} from 'react';
import classNames from 'classnames';
import {Snackbar, SnackbarWrapper} from '../src/index';
import {LineTickIcon, LoaderIcon, CloseCircleIcon} from '@cmds/icon';
import {Button} from '@cmds/button';
import './Preview.css';

const controls = [
    {
        name: 'Type',
        id: 'type',
        type: 'union',
        values: [
            {
                name: 'Fade after delay',
                id: 'fade',
            },
            {
                name: 'Interactive',
                id: 'interactive',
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
            {
                name: 'Custom properties',
                id: 'hasCustomProps',
            },
        ],
    },
];

const controlSetup = {
    controls,
    defaultState: {
        hasAction: true,
        hasIcon: true,
        type: 'fade',
        hasCustomProps: false,
    },
}

const InteractiveExample = ({controlState}) => {
    const [isSnackbarActive, setSnackbarActive] = useState(true);
    const [isSnackbarLoading, setSnackbarLoading] = useState(false);
    const [isSnackbarSaved, setSnackbarSaved] = useState(false);
    const [isFading, setFading] = useState(false);

    // Reset everything in case you were viewing the interactive version

    const resetExample = () => {
        setSnackbarActive(true);
        setFading(false);
        setSnackbarSaved(false);
    }

    useEffect(() => {
        resetExample();
        if (controlState.type === 'fade') {
            resetExample();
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
    }, [controlState]);

    const shouldShowAction = controlState.hasAction && !isSnackbarLoading && !isSnackbarSaved;

    const showSnackbarIcon = () => {
        if (isSnackbarLoading) {
            return <LoaderIcon />;
        } else if (isSnackbarSaved) {
            return <LineTickIcon />;
        } else {
            return <CloseCircleIcon />;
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

    return (
        <div
            className={classNames({
                'c-preview': true,
                'c-preview--has-custom-properties': controlState.hasCustomProps,
            })}
        >
            {controlState.type === 'interactive' ?
                <div>
                    <p style={{marginBottom: '1rem'}}>Click “Retry” in the Snackbar to watch the interaction</p>
                    <Button
                        appearance="secondary"
                        onClick={() => {
                            setSnackbarActive(true);
                            setFading(false);
                            setSnackbarSaved(false);
                        }}
                    >
                        Show the Snackbar again
                    </Button>
                </div>
            : 'The Snackbar will start to fade and disappear after 2 seconds; refresh to view again'}
            <SnackbarWrapper>
                {isSnackbarActive &&
                    <div className={classNames({
                        'c-snackbar-wrapper': true,
                        'c-snackbar-wrapper--is-fading': isFading,
                    })}>
                        <Snackbar
                            id="example"
                            iconSlot={controlState.hasIcon && showSnackbarIcon()}
                            action={shouldShowAction && {
                                onClick: () => retrySnackbar(),
                                buttonText: 'Retry',
                            }}
                        >
                            {showSnackbarText()}
                        </Snackbar>
                    </div>
                }
            </SnackbarWrapper>
        </div>
    );
}


const examples = [
    {
        name: 'Interactive',
        category: 'Interactive',
        component: InteractiveExample,
        controlSetup,
        codeSample: ({controlState}) => `<MyComponents type="${controlState.type}" appearance="${controlState.appearance}" />`,
    }
];

export {examples};

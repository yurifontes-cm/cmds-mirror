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
                name: 'Persistent',
                id: 'persistent',
            },
            {
                name: 'Fade after delay',
                id: 'fade',
            },
            {
                name: 'Interactive – click to show',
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
        ],
    },
];

const controlSetup = {
    controls,
    defaultState: {
        hasAction: true,
        hasIcon: true,
        type: 'persistent',
        action: 'default',
    },
}

const InteractiveExample = ({controlState}) => {
    const [isSnackbarActive, setSnackbarActive] = useState(true);
    const [isSnackbarLoading, setSnackbarLoading] = useState(false);
    const [isSnackbarSaved, setSnackbarSaved] = useState(false);
    const [isFading, setFading] = useState(false);

    // Persistent

    useEffect(() => {
        if (controlState.type === 'persistent') {
            setSnackbarActive(true);
            setFading(false);
        };
    }, [controlState]);

    // Fading

    useEffect(() => {
        if (controlState.type === 'fade') {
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
        <div>
            {controlState.type === 'interactive' &&
                <Button
                    appearance="secondary"
                    onClick={() => {
                        setSnackbarActive(true);
                        setFading(false);
                        setSnackbarSaved(false);
                    }}
                >
                    polly wants a cracker
                </Button>
            }
            <SnackbarWrapper>
                {isSnackbarActive &&
                    <div className={classNames({
                        'c-snackbar-wrapper': true,
                        'c-snackbar-wrapper--is-fading': isFading,
                    })}>
                        <Snackbar
                            id="example"
                            iconSlot={controlState.hasIcon && showSnackbarIcon()}
                            action={controlState.hasAction && {
                                onClick: () => retrySnackbar(),
                                buttonText: !isSnackbarLoading && !isSnackbarSaved && 'Retry',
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

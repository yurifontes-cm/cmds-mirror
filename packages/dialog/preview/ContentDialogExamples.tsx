import React, {useState, useEffect, useRef} from 'react';
import {Button} from '@cmds/button';
import {Calendar} from '@cmds/calendar';
import {Choice} from '@cmds/choice';
import {Input} from '@cmds/input';
import {Spacing} from '@cmds/spacing';
import {ReactClickOutside} from '@cm-utils/react-click-outside';
import {ContentDialog} from '../src/ContentDialog';
import './ContentDialogPreview.scss';

const controls = [
    {
        name: 'Sizes',
        id: 'sizes',
        type: 'union',
        values: [
            {
                name: 'Small',
                id: 'small',
            },
            {
                name: 'Medium',
                id: 'medium',
                default: true,
            },
            {
                name: 'Full',
                id: 'full',
            },
        ],
    },
    {
        name: 'Buttons',
        id: 'attributes',
        type: 'options',
        values: [
            {
                name: 'Primary button',
                id: 'hasPrimaryButton',
            },
            {
                name: 'Secondary button',
                id: 'hasSecondaryButton',
            },
        ],
    },
    {
        name: 'Attributes',
        id: 'attributes',
        type: 'options',
        values: [
            {
                name: 'Footer sticky',
                id: 'isFooterSticky',
            },
            {
                name: 'Close button',
                id: 'hasCloseButton',
            },
            {
                name: 'Footer slot',
                id: 'hasFooterSlot',
            },
            {
                name: 'Dividers',
                id: 'hasDividers',
            },
            {
                name: 'Dismissible outside',
                id: 'isDismissibleOutside',
            },
            {
                name: 'Footer hidden',
                id: 'isFooterHidden',
            },
        ],
    },
];

const controlSetup = {
    controls,
    defaultState: {
        sizes: 'medium',
        hasPrimaryButton: true,
        hasSecondaryButton: true,
        hasCloseButton: true,
        hasFooterSlot: true,
        hasDividers: true,
        isDismissibleOutside: false,
        isFooterHidden: false,
        isFooterSticky: true,
    },
};

const AlertInteractiveExample = ({controlState: exampleState}) => {
    const {
        sizes,
        hasPrimaryButton,
        hasSecondaryButton,
        hasCloseButton,
        hasFooterSlot,
        hasDividers,
        isDismissibleOutside,
        isFooterHidden,
        isFooterSticky,
    } = exampleState;

    const [isDialogActive, setDialogActive] = useState(false);
    const [checkedItems, setCheckedItems] = useState([]);
    const [isSendStatus, setSendStatus] = useState(false);
    const [inputValue, setInputValue] = useState('');
    const [singleDate, setSingleDate] = useState({
        day: 2,
        month: 2,
        year: 2020,
    });
    const [isCalActive, setCalActive] = useState(false);

    const ref = useRef({scrollStatus: false});

    const onToggleCheckbox = (id: string) => {
        const newCheckedItems = checkedItems.includes(id)
            ? checkedItems.concat(id)
            : checkedItems.filter((checkedItem) => checkedItem !== id);

        setCheckedItems(newCheckedItems);
    };

    useEffect(() => {
        const sidebar = document.querySelector('.cmds-preview-sidebar');

        // bloody zindex of preview sidebar
        if (isDialogActive) {
            sidebar.style.zIndex = '-1';
        } else {
            sidebar.style.zIndex = '1';
        }
    }, [isDialogActive]);

    return (
        <div>
            <Button id="alert-dialog" onClick={() => setDialogActive(true)}>
                Open dialog example
            </Button>
            {isDialogActive && (
                <ContentDialog
                    title="Cancel ‘My campaign 202058’?"
                    footerSlot={hasFooterSlot && <div style={{color: '#8e9aad'}}>Step 1 of 2</div>}
                    hasCloseButton={hasCloseButton}
                    hasDividers={hasDividers}
                    id="content-dialog-example"
                    isDismissibleOutside={isDismissibleOutside}
                    isFocusLockDisabled={true}
                    isFooterHidden={isFooterHidden}
                    isFooterSticky={isFooterSticky}
                    size={sizes}
                    onClose={() => {
                        setDialogActive(false);
                        console.log('closed');
                    }}
                    onOpen={() => {
                        console.log('opened');
                    }}
                    primaryButton={
                        hasPrimaryButton && (
                            <Button
                                onClick={() => {
                                    setDialogActive(false);
                                }}
                                type="submit"
                                id="next-id">
                                Next
                            </Button>
                        )
                    }
                    secondaryButton={
                        hasSecondaryButton && (
                            <Button
                                appearance="link-secondary"
                                onClick={() => {
                                    setDialogActive(false);
                                }}
                                id="cancel-id">
                                Cancel
                            </Button>
                        )
                    }
                    contentSlot={
                        <Spacing inside="medium">
                            <div className="cmds-g-layout-grouping">
                                <div>
                                    <Choice
                                        checked={checkedItems.includes('1')}
                                        name="choice-examples"
                                        id="example-choice1"
                                        onChange={(event) => {
                                            onToggleCheckbox('1');
                                            setSendStatus(false);
                                        }}
                                        type="checkbox"
                                        appearance="panel"
                                        heading="Immediately"
                                    />
                                </div>
                                <div>
                                    <Choice
                                        checked={checkedItems.includes('2')}
                                        name="choice-examples"
                                        id="example-choice2"
                                        onChange={(event) => {
                                            onToggleCheckbox('2');
                                            setSendStatus(true);
                                        }}
                                        type="checkbox"
                                        appearance="panel"
                                        heading="Schedule for later"
                                    />
                                </div>
                            </div>
                            <Spacing vertical="x-large">
                                {isSendStatus ? (
                                    <div>
                                        <p>
                                            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Incidunt quo unde
                                            quod porro odio repellat sed aut qui asperiores inventore quisquam corporis
                                            eveniet quas ipsam aliquam laborum sint, quidem est.
                                        </p>
                                        <p>
                                            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Incidunt quo unde
                                            quod porro odio repellat sed aut qui asperiores inventore quisquam corporis
                                            eveniet quas ipsam aliquam laborum sint, quidem est.
                                        </p>
                                        <p>
                                            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Incidunt quo unde
                                            quod porro odio repellat sed aut qui asperiores inventore quisquam corporis
                                            eveniet quas ipsam aliquam laborum sint, quidem est.
                                        </p>
                                        <p>
                                            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Incidunt quo unde
                                            quod porro odio repellat sed aut qui asperiores inventore quisquam corporis
                                            eveniet quas ipsam aliquam laborum sint, quidem est.
                                        </p>
                                        <p>
                                            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Incidunt quo unde
                                            quod porro odio repellat sed aut qui asperiores inventore quisquam corporis
                                            eveniet quas ipsam aliquam laborum sint, quidem est.
                                        </p>
                                        <p>
                                            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Incidunt quo unde
                                            quod porro odio repellat sed aut qui asperiores inventore quisquam corporis
                                            eveniet quas ipsam aliquam laborum sint, quidem est.
                                        </p>
                                        <p>
                                            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Incidunt quo unde
                                            quod porro odio repellat sed aut qui asperiores inventore quisquam corporis
                                            eveniet quas ipsam aliquam laborum sint, quidem est.
                                        </p>
                                        <p>
                                            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Incidunt quo unde
                                            quod porro odio repellat sed aut qui asperiores inventore quisquam corporis
                                            eveniet quas ipsam aliquam laborum sint, quidem est.
                                        </p>
                                        <p>
                                            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Incidunt quo unde
                                            quod porro odio repellat sed aut qui asperiores inventore quisquam corporis
                                            eveniet quas ipsam aliquam laborum sint, quidem est.
                                        </p>
                                        <p>
                                            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Incidunt quo unde
                                            quod porro odio repellat sed aut qui asperiores inventore quisquam corporis
                                            eveniet quas ipsam aliquam laborum sint, quidem est.
                                        </p>
                                        <p>
                                            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Incidunt quo unde
                                            quod porro odio repellat sed aut qui asperiores inventore quisquam corporis
                                            eveniet quas ipsam aliquam laborum sint, quidem est.
                                        </p>
                                        <p>
                                            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Incidunt quo unde
                                            quod porro odio repellat sed aut qui asperiores inventore quisquam corporis
                                            eveniet quas ipsam aliquam laborum sint, quidem est.
                                        </p>
                                        <p>
                                            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Incidunt quo unde
                                            quod porro odio repellat sed aut qui asperiores inventore quisquam corporis
                                            eveniet quas ipsam aliquam laborum sint, quidem est.
                                        </p>
                                        <p>
                                            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Incidunt quo unde
                                            quod porro odio repellat sed aut qui asperiores inventore quisquam corporis
                                            eveniet quas ipsam aliquam laborum sint, quidem est.
                                        </p>
                                        <p>
                                            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Incidunt quo unde
                                            quod porro odio repellat sed aut qui asperiores inventore quisquam corporis
                                            eveniet quas ipsam aliquam laborum sint, quidem est.
                                        </p>
                                        <p>
                                            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Incidunt quo unde
                                            quod porro odio repellat sed aut qui asperiores inventore quisquam corporis
                                            eveniet quas ipsam aliquam laborum sint, quidem est.
                                        </p>
                                        <p>
                                            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Incidunt quo unde
                                            quod porro odio repellat sed aut qui asperiores inventore quisquam corporis
                                            eveniet quas ipsam aliquam laborum sint, quidem est.
                                        </p>
                                        <p>
                                            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Incidunt quo unde
                                            quod porro odio repellat sed aut qui asperiores inventore quisquam corporis
                                            eveniet quas ipsam aliquam laborum sint, quidem est.
                                        </p>
                                        <p>
                                            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Incidunt quo unde
                                            quod porro odio repellat sed aut qui asperiores inventore quisquam corporis
                                            eveniet quas ipsam aliquam laborum sint, quidem est.
                                        </p>
                                        <p>
                                            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Incidunt quo unde
                                            quod porro odio repellat sed aut qui asperiores inventore quisquam corporis
                                            eveniet quas ipsam aliquam laborum sint, quidem est.
                                        </p>
                                        <p>
                                            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Incidunt quo unde
                                            quod porro odio repellat sed aut qui asperiores inventore quisquam corporis
                                            eveniet quas ipsam aliquam laborum sint, quidem est.
                                        </p>
                                        <p>
                                            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Incidunt quo unde
                                            quod porro odio repellat sed aut qui asperiores inventore quisquam corporis
                                            eveniet quas ipsam aliquam laborum sint, quidem est.
                                        </p>
                                        <p>
                                            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Incidunt quo unde
                                            quod porro odio repellat sed aut qui asperiores inventore quisquam corporis
                                            eveniet quas ipsam aliquam laborum sint, quidem est.
                                        </p>
                                        <p>
                                            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Incidunt quo unde
                                            quod porro odio repellat sed aut qui asperiores inventore quisquam corporis
                                            eveniet quas ipsam aliquam laborum sint, quidem est.
                                        </p>
                                        <p>
                                            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Incidunt quo unde
                                            quod porro odio repellat sed aut qui asperiores inventore quisquam corporis
                                            eveniet quas ipsam aliquam laborum sint, quidem est.
                                        </p>
                                        <p>
                                            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Incidunt quo unde
                                            quod porro odio repellat sed aut qui asperiores inventore quisquam corporis
                                            eveniet quas ipsam aliquam laborum sint, quidem est.
                                        </p>
                                        <p>
                                            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Incidunt quo unde
                                            quod porro odio repellat sed aut qui asperiores inventore quisquam corporis
                                            eveniet quas ipsam aliquam laborum sint, quidem est.
                                        </p>
                                        <p>
                                            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Incidunt quo unde
                                            quod porro odio repellat sed aut qui asperiores inventore quisquam corporis
                                            eveniet quas ipsam aliquam laborum sint, quidem est.
                                        </p>
                                        <p>
                                            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Incidunt quo unde
                                            quod porro odio repellat sed aut qui asperiores inventore quisquam corporis
                                            eveniet quas ipsam aliquam laborum sint, quidem est.
                                        </p>
                                        <p>
                                            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Incidunt quo unde
                                            quod porro odio repellat sed aut qui asperiores inventore quisquam corporis
                                            eveniet quas ipsam aliquam laborum sint, quidem est.
                                        </p>
                                        <p>
                                            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Incidunt quo unde
                                            quod porro odio repellat sed aut qui asperiores inventore quisquam corporis
                                            eveniet quas ipsam aliquam laborum sint, quidem est.
                                        </p>
                                        <p>
                                            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Incidunt quo unde
                                            quod porro odio repellat sed aut qui asperiores inventore quisquam corporis
                                            eveniet quas ipsam aliquam laborum sint, quidem est.
                                        </p>
                                        <p>
                                            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Incidunt quo unde
                                            quod porro odio repellat sed aut qui asperiores inventore quisquam corporis
                                            eveniet quas ipsam aliquam laborum sint, quidem est.
                                        </p>
                                        <p>
                                            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Incidunt quo unde
                                            quod porro odio repellat sed aut qui asperiores inventore quisquam corporis
                                            eveniet quas ipsam aliquam laborum sint, quidem est.
                                        </p>
                                        <p>
                                            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Incidunt quo unde
                                            quod porro odio repellat sed aut qui asperiores inventore quisquam corporis
                                            eveniet quas ipsam aliquam laborum sint, quidem est.
                                        </p>

                                        <ReactClickOutside
                                            id="tooltip-click-outside"
                                            excludeSelectors={['#snapshot-list-details-trigger']}
                                            callback={() => {
                                                if (!ref.current.scrollStatus) {
                                                    setCalActive(false);
                                                }
                                            }}>
                                            <Input
                                                value={inputValue}
                                                id="full-name"
                                                label="Full name"
                                                hideLabel={true}
                                                placeholder="Date"
                                                onChange={(event) => {
                                                    const {currentTarget} = event;

                                                    const {value} = currentTarget;

                                                    setInputValue(value);
                                                }}
                                                onBlur={(event) => {
                                                    // can also handle blur events and anything an input can use
                                                    console.log('event:', event.currentTarget.value);
                                                    // setCalActive(false);
                                                }}
                                                onFocus={() => {
                                                    setCalActive(true);
                                                }}
                                            />

                                            <div className="c-cal">
                                                <div className="c-cal__inner">
                                                    {isCalActive && (
                                                        <Calendar
                                                            id="example"
                                                            numberOfMonths="one"
                                                            date={{
                                                                day: 2,
                                                                month: 2,
                                                                year: 2020,
                                                            }}
                                                            type="single-date"
                                                            onSelectDate={({day, month, year}) => {
                                                                setSingleDate({day, month, year});
                                                            }}
                                                        />
                                                    )}
                                                </div>
                                            </div>
                                        </ReactClickOutside>

                                        <p>
                                            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Incidunt quo unde
                                            quod porro odio repellat sed aut qui asperiores inventore quisquam corporis
                                            eveniet quas ipsam aliquam laborum sint, quidem est.
                                        </p>
                                        <p>
                                            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Incidunt quo unde
                                            quod porro odio repellat sed aut qui asperiores inventore quisquam corporis
                                            eveniet quas ipsam aliquam laborum sint, quidem est.
                                        </p>
                                        <p>
                                            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Incidunt quo unde
                                            quod porro odio repellat sed aut qui asperiores inventore quisquam corporis
                                            eveniet quas ipsam aliquam laborum sint, quidem est.
                                        </p>
                                        <p>
                                            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Incidunt quo unde
                                            quod porro odio repellat sed aut qui asperiores inventore quisquam corporis
                                            eveniet quas ipsam aliquam laborum sint, quidem est.
                                        </p>
                                        <p>
                                            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Incidunt quo unde
                                            quod porro odio repellat sed aut qui asperiores inventore quisquam corporis
                                            eveniet quas ipsam aliquam laborum sint, quidem est.
                                        </p>
                                        <p>
                                            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Incidunt quo unde
                                            quod porro odio repellat sed aut qui asperiores inventore quisquam corporis
                                            eveniet quas ipsam aliquam laborum sint, quidem est.
                                        </p>
                                        <p>
                                            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Incidunt quo unde
                                            quod porro odio repellat sed aut qui asperiores inventore quisquam corporis
                                            eveniet quas ipsam aliquam laborum sint, quidem est.
                                        </p>
                                        <p>
                                            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Incidunt quo unde
                                            quod porro odio repellat sed aut qui asperiores inventore quisquam corporis
                                            eveniet quas ipsam aliquam laborum sint, quidem est.
                                        </p>
                                        <p>
                                            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Incidunt quo unde
                                            quod porro odio repellat sed aut qui asperiores inventore quisquam corporis
                                            eveniet quas ipsam aliquam laborum sint, quidem est.
                                        </p>
                                        <p>
                                            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Incidunt quo unde
                                            quod porro odio repellat sed aut qui asperiores inventore quisquam corporis
                                            eveniet quas ipsam aliquam laborum sint, quidem est.
                                        </p>
                                        <p>
                                            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Incidunt quo unde
                                            quod porro odio repellat sed aut qui asperiores inventore quisquam corporis
                                            eveniet quas ipsam aliquam laborum sint, quidem est.
                                        </p>
                                        <p>
                                            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Incidunt quo unde
                                            quod porro odio repellat sed aut qui asperiores inventore quisquam corporis
                                            eveniet quas ipsam aliquam laborum sint, quidem est.
                                        </p>
                                        <p>
                                            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Incidunt quo unde
                                            quod porro odio repellat sed aut qui asperiores inventore quisquam corporis
                                            eveniet quas ipsam aliquam laborum sint, quidem est.
                                        </p>
                                        <p>
                                            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Incidunt quo unde
                                            quod porro odio repellat sed aut qui asperiores inventore quisquam corporis
                                            eveniet quas ipsam aliquam laborum sint, quidem est.
                                        </p>
                                        <p>
                                            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Incidunt quo unde
                                            quod porro odio repellat sed aut qui asperiores inventore quisquam corporis
                                            eveniet quas ipsam aliquam laborum sint, quidem est.
                                        </p>
                                        <p>
                                            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Incidunt quo unde
                                            quod porro odio repellat sed aut qui asperiores inventore quisquam corporis
                                            eveniet quas ipsam aliquam laborum sint, quidem est.
                                        </p>
                                    </div>
                                ) : (
                                    <div>
                                        <p>This is a immediate send</p>
                                    </div>
                                )}
                            </Spacing>
                        </Spacing>
                    }
                />
            )}
        </div>
    );
};

const examples = [
    {
        name: 'ContentDialog',
        component: AlertInteractiveExample,
        category: 'Interactive',
        controlSetup,
    },
];

export {examples as contentDialogExamples};

import React, {useState, useRef} from 'react';
import classNames from 'classnames';
import {ChoiceDialog} from '../src/ChoiceDialog';
import {Button} from '@cmds/button';
import {Input} from '@cmds/input';
import {Spacing} from '@cmds/spacing';

import {ReactClickOutside} from '@cm-utils/react-click-outside';
import {Choice} from '@cmds/choice';
import {Calendar} from '@cmds/calendar';
import {Typeahead} from '@cmds/typeahead';

const controls = [
    {
        name: 'Attributes',
        id: 'attributes',
        type: 'options',
        values: [
            {
                name: 'Secondary button',
                id: 'hasSecondary',
            },
            {
                name: 'Has custom footerSlot',
                id: 'hasCustomFooter',
            },
            {
                name: 'Footer sticky',
                id: 'isFooterSticky',
            },
            {
                name: 'Has close button',
                id: 'hasCloseButton',
            },
            {
                name: 'Dismissible outside',
                id: 'isDismissibleOutside',
            },
        ],
    },
    {
        name: 'Width',
        id: 'width',
        type: 'union',
        values: [
            {
                name: 'Small/default (652px)',
                id: '652px',
            },
            {
                name: 'Medium (962px)',
                id: '962px',
                default: true,
            },
            {
                name: 'Full (100%)',
                id: '100%',
            },
        ],
    },
    {
        name: 'Theme',
        id: 'theme',
        type: 'union',
        values: [
            {
                name: 'None',
                id: 'theme-none',
            },
            {
                name: 'Dark',
                id: 'dark',
            },
        ],
    },
];

const controlSetup = {
    controls,
    defaultState: {
        hasSecondary: true,
        theme: 'theme-none',
        hasCustomFooter: false,
    },
}

const ChoiceDialogInteractiveExample = ({controlState: exampleState}) => {

    const {hasSecondary} = exampleState;

    const [isDialogActive, setDialogActive] = useState(false);

    const [checkedRadio, setCheckedRadio] = useState('');
    const [inputValue, setInputValue] = useState('');
    const [singleDate, setSingleDate] = useState({
        day: 2,
        month: 2,
        year: 2020,
    });
    const [isCalActive, setCalActive] = useState(false);

    const ref = useRef({scrollStatus: false});

    const [typeaheadInputValue, setTypeaheadInputValue] = useState('');

    const [typeaheadSelectedValue, setTypeaheadSelectedValue] = useState(undefined);

    return (
        <div className={classNames({
            [`c-preview-dialog-${exampleState.theme}-theme`]: exampleState.theme,
        })}>
        <Button id="choice-dialog" onClick={() => setDialogActive(true)}>
                Open dialog example
            </Button>
            {isDialogActive && (
                <ChoiceDialog
                    width={exampleState.width}
                    onClose={() => {
                        setDialogActive(false);
                    }}
                    title="Edit campaign name"
                    primaryButtonSlot={!exampleState.hasCustomFooter &&
                        <div>
                            <Button
                                size="full"
                                id="save"
                                onClick={() => {
                                    setDialogActive(false);
                                }}>Save</Button>
                            </div>
                    }
                    secondaryButtonSlot={(hasSecondary && !exampleState.hasCustomFooter)
                        ? <Button
                            onClick={() => {
                                setDialogActive(false);
                            }}
                            appearance="link-secondary" id="cancel">Cancel</Button>
                        : undefined
                    }
                    footerSlot={exampleState.hasCustomFooter ? (
                        <div className="cmds-g-layout-pinned">
                            <div className="cmds-g-layout-grouping">
                                <Button
                                    id="send" onClick={() => {
                                        setDialogActive(false);
                                    }}>Send</Button>
                                <Button appearance="link-secondary" id="cancel">Cancel</Button>
                            </div>
                            <Button
                                onClick={() => {
                                    setDialogActive(false);
                                }}
                                appearance="link-secondary" id="save-close">Save &amp; close</Button>
                        </div>
                    ) : undefined}
                    hasCloseButton={exampleState.hasCloseButton}
                    isDismissibleOutside={exampleState.isDismissibleOutside}
                    isFooterSticky={exampleState.isFooterSticky}
                >
                    <div>
                    {exampleState.isFooterSticky ? (
                        <Spacing between="small">
                            <div className="cmds-g-layout-grouping">
                                <div>
                                    <Choice
                                        checked={checkedRadio === '1'}
                                        name="choice-examples"
                                        id="example-choice1"
                                        onChange={(event) => {
                                            setCheckedRadio('1');
                                        }}
                                        type="radio"
                                        appearance="panel"
                                        label="Immediately"
                                    />
                                </div>
                                <div>
                                    <Choice
                                        checked={checkedRadio === '2'}
                                        name="choice-examples"
                                        id="example-choice2"
                                        onChange={(event) => {
                                            setCheckedRadio('2');
                                        }}
                                        type="radio"
                                        appearance="panel"
                                        label="Schedule for later"
                                    />
                                </div>
                            </div>
                            <p>
                                This example is an attempt to rebuild the ContentDialog with the ChoiceDialog so that it can be phased out (if that is possible!) This example is an attempt to rebuild the ContentDialog with the ChoiceDialog so that it can be phased out (if that is possible!)
                            </p>
                            <p>
                                This example is an attempt to rebuild the ContentDialog with the ChoiceDialog so that it can be phased out (if that is possible!) This example is an attempt to rebuild the ContentDialog with the ChoiceDialog so that it can be phased out (if that is possible!)
                            </p>
                            <p>
                                This example is an attempt to rebuild the ContentDialog with the ChoiceDialog so that it can be phased out (if that is possible!) This example is an attempt to rebuild the ContentDialog with the ChoiceDialog so that it can be phased out (if that is possible!)
                            </p>
                            <p>
                                This example is an attempt to rebuild the ContentDialog with the ChoiceDialog so that it can be phased out (if that is possible!) This example is an attempt to rebuild the ContentDialog with the ChoiceDialog so that it can be phased out (if that is possible!)
                            </p>
                            <p>
                                This example is an attempt to rebuild the ContentDialog with the ChoiceDialog so that it can be phased out (if that is possible!) This example is an attempt to rebuild the ContentDialog with the ChoiceDialog so that it can be phased out (if that is possible!)
                            </p>
                            <p>
                                This example is an attempt to rebuild the ContentDialog with the ChoiceDialog so that it can be phased out (if that is possible!) This example is an attempt to rebuild the ContentDialog with the ChoiceDialog so that it can be phased out (if that is possible!)
                            </p>
                            <p>
                                This example is an attempt to rebuild the ContentDialog with the ChoiceDialog so that it can be phased out (if that is possible!) This example is an attempt to rebuild the ContentDialog with the ChoiceDialog so that it can be phased out (if that is possible!)
                            </p>
                            <p>
                                This example is an attempt to rebuild the ContentDialog with the ChoiceDialog so that it can be phased out (if that is possible!) This example is an attempt to rebuild the ContentDialog with the ChoiceDialog so that it can be phased out (if that is possible!)
                            </p>
                            <p>
                                This example is an attempt to rebuild the ContentDialog with the ChoiceDialog so that it can be phased out (if that is possible!) This example is an attempt to rebuild the ContentDialog with the ChoiceDialog so that it can be phased out (if that is possible!)
                            </p>
                            <p>
                                This example is an attempt to rebuild the ContentDialog with the ChoiceDialog so that it can be phased out (if that is possible!) This example is an attempt to rebuild the ContentDialog with the ChoiceDialog so that it can be phased out (if that is possible!)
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
                            <Typeahead
                                onInputChange={(inputValue) => {
                                    setTypeaheadInputValue(inputValue);
                                }}
                                inputValue={typeaheadInputValue}
                                onChange={(selected) => {
                                    setTypeaheadSelectedValue(selected);
                                }}
                                value={typeaheadSelectedValue}
                                id="example-typeahead"
                                noOptionsMessage={() => 'No options'}
                                placeholder="Select your name"
                                errorMessage="Please select an option"
                                label="Default typeahead"
                                options={[
                                    {"value":"ryan","label":"Ryan"},
                                    {"value":"chris","label":"Chris"},
                                    {"value":"georgie","label":"Georgie"},
                                    {"value":"sam","label":"Sam"},
                                    {"value":"clem","label":"Clem"},
                                    {"value":"liam","label":"Liam"},
                                    {"value":"david","label":"David"},
                                    {"value":"tommy","label":"Tommy"},
                                    {"value":"rusty","label":"Rusty"}
                                ]}
                            />
                        </Spacing>
                    ) : (
                        <Spacing between="medium">
                            <Input id="campaign-name" label="Name your campaign" onChange={() => {}} />
                            <Input id="campaign-name" label="Name your campaign" onChange={() => {}} />
                            <Input id="campaign-name" label="Name your campaign" onChange={() => {}} />
                            <Input id="campaign-name" label="Name your campaign" onChange={() => {}} />
                            <Input id="campaign-name" label="Name your campaign" onChange={() => {}} />
                        </Spacing>
                    )}
                    </div>
                </ChoiceDialog>)}

        </div>
    )
}


const examples = [
    {
        name: 'ChoiceDialog',
        component: ChoiceDialogInteractiveExample,
        category: 'Interactive',
        controlSetup,
    },
]

export {examples as choiceDialogExamples};
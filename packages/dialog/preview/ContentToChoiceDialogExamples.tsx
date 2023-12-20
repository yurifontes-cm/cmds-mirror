import React, {useState, useEffect, useRef} from 'react';
import classNames from 'classnames';
import {Button} from '@cmds/button';
import {Calendar} from '@cmds/calendar';
import {Choice} from '@cmds/choice';
import {Input} from '@cmds/input';
import {Spacing} from '@cmds/spacing';
import {ReactClickOutside} from '@cm-utils/react-click-outside';
import {ChoiceDialog} from '../src/ChoiceDialog';
import {Typeahead} from '@cmds/typeahead';
// import './ContentDialogPreview.scss';

const controls = [
    {
        name: 'Width',
        id: 'width',
        type: 'union',
        values: [
            {
                name: 'Small (652px)',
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
                name: 'Dismissible outside',
                id: 'isDismissibleOutside',
            },
            {
                name: 'Whole dialog scrollable',
                id: 'isScrollable',
            },
            {
                name: 'Contents of dialog are scrollable',
                id: 'isContentScrollable',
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
        width: '962px',
        hasPrimaryButton: true,
        hasSecondaryButton: true,
        isDismissibleOutside: false,
        isFooterSticky: true,
        theme: 'theme-none',
    },
};

const ContentToChoiceDialogExamples = ({controlState: exampleState}) => {
    const {
        width,
        hasPrimaryButton,
        hasSecondaryButton,
        isDismissibleOutside,
        isFooterSticky,
    } = exampleState;

    const [isDialogActive, setDialogActive] = useState(false);
    const [checkedRadio, setCheckedRadio] = useState('');
    const [isSendStatus, setSendStatus] = useState(false);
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
            <p>This example is an attempt to rebuild the ContentDialog with the ChoiceDialog so that it can be phased out (if that is possible!)</p>
            <Button id="alert-dialog" onClick={() => setDialogActive(true)}>
                Open ChoiceDialog
            </Button>
            {isDialogActive && (
                <ChoiceDialog
                    width={exampleState.width}
                    title="Rebuilding ContentDialog from ChoiceDialog"
                    id="content-dialog-example"
                    isContentScrollable={exampleState.isContentScrollable}
                    isDismissibleOutside={exampleState.isDismissibleOutside}
                    isScrollable={exampleState.isScrollable}
                    isFooterSticky={isFooterSticky}
                    onClose={() => {
                        setDialogActive(false);
                        console.log('closed');
                    }}
                    primaryButtonSlot={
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
                    secondaryButtonSlot={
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
                >
                    <React.Fragment>
                        <div className="cmds-g-layout-grouping">
                            <div>
                                <Choice
                                    checked={checkedRadio === '1'}
                                    name="choice-examples"
                                    id="example-choice1"
                                    onChange={(event) => {
                                        setCheckedRadio('1');
                                        setSendStatus(false);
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
                                        setSendStatus(true);
                                    }}
                                    type="radio"
                                    appearance="panel"
                                    label="Schedule for later"
                                />
                            </div>
                        </div>
                        <Spacing vertical="x-large">
                            {isSendStatus ? (
                                <div>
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
            options={[{"value":"ryan","label":"Ryan"},{"value":"chris","label":"Chris"},{"value":"georgie","label":"Georgie"},{"value":"ryan","label":"Ryan"},{"value":"chris","label":"Chris"},{"value":"georgie","label":"Georgie"},{"value":"ryan","label":"Ryan"},{"value":"chris","label":"Chris"},{"value":"georgie","label":"Georgie"}]}
        />
                                </div>
                            ) : (
                                <div>
                                    <p>This is an immediate send</p>
                                </div>
                            )}
                        </Spacing>
                    </React.Fragment>
                </ChoiceDialog>
            )}
        </div>
    );
};

const examples = [
    {
        name: 'ContentDialog to ChoiceDialog',
        component: ContentToChoiceDialogExamples,
        category: 'Interactive',
        controlSetup,
    },
];

export {examples as contentToChoiceDialogExamples};

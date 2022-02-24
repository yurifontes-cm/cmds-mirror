import React, {Component, PureComponent, useState} from 'react';

import {Choice, ChoiceGroup} from '../src';
import uuid from 'uuid';
import {Spacing} from '@cmds/spacing';
import {AddIcon} from '@cmds/icon';
import {ThemeSwitcher} from '@cmds/theme-switcher';
import {Input} from '@cmds/input';
import classNames from 'classnames';
import './Preview.scss';


class IndeterminateContainer extends Component {
    render() {
        return (
            <Spacing type="children" size="large">
                <div>
                    <Choice type="checkbox" id="child1" label="Potato" defaultChecked={true} />
                    <Choice type="checkbox" id="child2" label="Green eggs" isIndeterminate={true} />
                    <Choice type="checkbox" id="child3" label="Ham" />
                </div>
            </Spacing>
        );
    }
}

const ChoiceInGrid = () => {
    const [checkedItems, setCheckedItems] = useState(['1']);

    const onToggleCheckbox = (id: string) => {};

    return (
        <div
            style={{
                // is fine if we use grid
                display: 'grid',
                gridGap: '0.5rem 1rem',
                gridTemplateColumns: '1fr 1fr',
                // display: 'flex',
                // flexWrap: 'wrap',
            }}>
            {/* <div style={{flexGrow: 1, width: '200px'}}> */}
            <Choice
                checked={checkedItems.includes('1')}
                name="choice-examples"
                id="example-choice1"
                onChange={(event) => {
                    onToggleCheckbox('1');
                }}
                label="Send one or more emails to welcome new subscribers when they sign up"
                type="checkbox"
                appearance="panel"
                heading="Subscriber joins the list"
            />
            {/* </div>
                <div style={{flexGrow: 1, width: '200px'}}> */}
            <Choice
                checked={checkedItems.includes('2')}
                name="choice-examples"
                id="example-choice2"
                onChange={(event) => {
                    onToggleCheckbox('2');
                }}
                label="Trigger this journey when a subscriber is added to the segment for the first time"
                type="checkbox"
                appearance="panel"
                heading="Subscriber enters a segment"
            />
            {/* </div>
                <div style={{flexGrow: 1, width: '200px'}}> */}

            <Choice
                checked={checkedItems.includes('3')}
                name="choice-examples"
                id="example-choice3"
                onChange={(event) => {
                    onToggleCheckbox('3');
                }}
                label="Trigger this journey when a subscriber no longer meets the rules of this segment"
                type="checkbox"
                appearance="panel"
                heading="Subscriber exits a segment"
            />
            {/* </div> */}

            <Choice
                checked={checkedItems.includes('4')}
                name="choice-examples"
                id="example-choice4"
                onChange={(event) => {
                    onToggleCheckbox('4');
                }}
                label="Trigger this journey based on a subscriber's date field"
                type="checkbox"
                appearance="panel"
                heading="A date"
            />
            {/* <div style={{flexGrow: 1, width: '200px'}}> */}

            <Choice
                checked={checkedItems.includes('5')}
                name="choice-examples"
                id="example-choice5"
                onChange={(event) => {
                    onToggleCheckbox('5');
                }}
                label="Trigger this journey based on the anniversary of a subscriber's date field"
                type="checkbox"
                appearance="panel"
                heading="An anniversary of a date"
            />
            {/* </div> */}
        </div>
    );
};

const ChoiceNested = () => {
    const [topCategory, setTopCategory] = useState('1');

    const [inputText, setInputText] = useState('');

    return (
        <div
            style={{
                display: 'grid',
                gridGap: '0.25rem 0.5rem',
                gridTemplateColumns: '1fr',
            }}>
            <div>
                <Choice
                    checked={topCategory === '1'}
                    name="top-category"
                    id="example-choice1"
                    onChange={(event) => {
                        setTopCategory('1');
                    }}
                    label="Campaigns tagged as"
                    type="radio"
                    appearance="none"
                />

                {topCategory === '1' ? (
                    <div style={{display: 'grid', paddingLeft: '1.5rem'}}>
                        <Input
                            label="Some label"
                            hideLabel={true}
                            id="topCategoryDetail"
                            onChange={(e) => {
                                setInputText(e.currentTarget.value);
                            }}
                            value={inputText}
                        />
                    </div>
                ) : null}
            </div>
            <div>
                <Choice
                    checked={topCategory === '2'}
                    name="top-category"
                    id="example-choice2"
                    onChange={(event) => {
                        setTopCategory('2');
                    }}
                    label="Trigger this journey when a subscriber is added to the segment for the first time"
                    type="radio"
                    appearance="none"
                />
            </div>
        </div>
    );
};

export const staticExamples = [
    {
        name: 'Choice nested',
        category: 'Nested',
        component: ChoiceNested,
    },
    {
        name: 'Choice in grid',
        category: 'Layout',
        component: ChoiceInGrid,
    },
    {
        name: 'Branded Templates - Template selection',
        category: 'Custom CSS',
        component: () => {
            const [checkedItem, setCheckedItem] = useState('');
            const [hasImageLoaded, setHasImageLoaded] = useState(false);

            return (
                <div
                    className="c-preview-template"
                    style={{
                        display: 'grid',
                        gridTemplateColumns: '1fr 1fr 1fr',
                        gridGap: '8px',
                    }}>
                    <div className="c-choice-wrapper">
                        <Choice
                            appearance="base-panel"
                            ariaLabel="Reuse"
                            type="radio"
                            disabled={false}
                            checked={checkedItem === '1'}
                            label={
                                <div
                                    className={classNames({
                                        'c-branded-template-template__label': true,
                                        'is-template-checked': checkedItem === '1',
                                    })}>
                                    <img
                                        className={classNames({
                                            'cmds-g-hidden': !hasImageLoaded,
                                        })}
                                        alt={'Template 1'}
                                        src={
                                            'https://img.createsend1.com/static/ts/i/62/D77/AB0/62D77AB0-620x760.jpg?0110062042'
                                        }
                                        onLoad={() => setHasImageLoaded(true)}
                                        onError={() => {
                                            console.log('error');
                                        }}
                                    />
                                    <div className="c-branded-template-template__info-panel">
                                        <h3 className="cmds-subtitle">{'Template 1'}</h3>
                                    </div>
                                </div>
                            }
                            name="radio-panel"
                            id={'radio-1'}
                            onChange={() => {
                                setCheckedItem('1');
                            }}
                        />
                    </div>
                    <div className="c-choice-wrapper">
                        <Choice
                            appearance="base-panel"
                            ariaLabel="Template"
                            type="radio"
                            disabled={false}
                            checked={checkedItem === '2'}
                            label={
                                <div
                                    className={classNames({
                                        'c-branded-template-template__label': true,
                                        'is-template-checked': checkedItem === '2',
                                    })}>
                                    <img
                                        className={classNames({
                                            'cmds-g-hidden': !hasImageLoaded,
                                        })}
                                        alt={'Template 2'}
                                        src={
                                            'https://img.createsend1.com/static/ts/i/DA/6B1/DD5/DA6B1DD5-620x760.jpg?0110062041'
                                        }
                                        onLoad={() => setHasImageLoaded(true)}
                                        onError={() => {
                                            console.log('error');
                                        }}
                                    />
                                    <div className="c-branded-template-template__info-panel">
                                        <h3 className="cmds-subtitle">{'Template 2'}</h3>
                                    </div>
                                </div>
                            }
                            name="radio-panel"
                            id={'radio-2'}
                            onChange={() => {
                                setCheckedItem('2');
                            }}
                        />
                    </div>
                    <div className="c-choice-wrapper">
                        <Choice
                            appearance="base-panel"
                            ariaLabel="HTML"
                            type="radio"
                            disabled={false}
                            checked={checkedItem === '3'}
                            label={
                                <div
                                    className={classNames({
                                        'c-branded-template-template__label': true,
                                        'is-template-checked': checkedItem === '3',
                                    })}>
                                    <img
                                        className={classNames({
                                            'cmds-g-hidden': !hasImageLoaded,
                                        })}
                                        alt={'Template 3'}
                                        src={
                                            'https://img.createsend1.com/static/ts/i/3A/B46/AE6/3AB46AE6-620x760.jpg?0110062042'
                                        }
                                        onLoad={() => setHasImageLoaded(true)}
                                        onError={() => {
                                            console.log('error');
                                        }}
                                    />
                                    <div className="c-branded-template-template__info-panel">
                                        <h3 className="cmds-subtitle">{'Template 3'}</h3>
                                    </div>
                                </div>
                            }
                            name="radio-panel"
                            id={'radio-3'}
                            onChange={() => {
                                setCheckedItem('3');
                            }}
                        />
                    </div>
                </div>
            );
        },
    },
    {
        name: 'Branded Templates - Logo selection',
        category: 'Custom CSS',
        component: () => {
            const [checkedItem, setCheckedItem] = useState('');
            const [hasImageLoaded, setHasImageLoaded] = useState(false);
            const [isCustomLogo, setIsSetCustomLogo] = useState(false);

            return (
                <div
                    className="c-preview-logo"
                    style={{
                        display: 'flex',
                        height: '5rem',
                        gap: '8px',
                    }}>
                    <Choice
                        appearance="base-panel"
                        ariaLabel="Reuse"
                        type="radio"
                        disabled={false}
                        {...(isCustomLogo ? {checked: false} : {checked: checkedItem === '1'})}
                        label={
                            <div
                                className={classNames({
                                    'c-branded-template-logo__label': true,
                                    'is-landscape': true,
                                })}>
                                <img
                                    alt={`Logo choice 1`}
                                    className="c-branded-template__logo"
                                    src="https://www.google.com/images/branding/googlelogo/2x/googlelogo_color_92x30dp.png"
                                />
                            </div>
                        }
                        name="radio-panel"
                        id={'radio-1'}
                        onChange={() => {
                            setCheckedItem('1');
                            setIsSetCustomLogo(false);
                        }}
                    />
                    <Choice
                        appearance="base-panel"
                        ariaLabel="Template"
                        type="radio"
                        disabled={false}
                        {...(isCustomLogo ? {checked: false} : {checked: checkedItem === '2'})}
                        label={
                            <div
                                className={classNames({
                                    'c-branded-template-logo__label': true,
                                })}>
                                <img
                                    alt={`Logo choice 1`}
                                    className="c-branded-template-logo__logo"
                                    src="https://www.google.com/images/branding/googlelogo/2x/googlelogo_color_92x30dp.png"
                                />
                            </div>
                        }
                        name="radio-panel"
                        id={'radio-2'}
                        onChange={() => {
                            setCheckedItem('2');
                            setIsSetCustomLogo(false);
                        }}
                    />
                    <Choice
                        appearance="base-panel"
                        ariaLabel="HTML"
                        type="radio"
                        disabled={false}
                        checked={isCustomLogo}
                        label={
                            <div
                                className={classNames({
                                    'c-branded-template-logo__label': true,
                                    'c-branded-templates-logo__custom-choice-label': !isCustomLogo,
                                    'is-landscape': !isCustomLogo,
                                })}>
                                {isCustomLogo ? (
                                    <React.Fragment>
                                        <img
                                            alt={`Uploaded logo`}
                                            className="c-branded-template-logo__logo"
                                            src="https://images.unsplash.com/photo-1553835973-dec43bfddbeb?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2070&q=80"
                                        />
                                    </React.Fragment>
                                ) : (
                                    <AddIcon color="#8e9aad" size="16" />
                                )}
                            </div>
                        }
                        name="radio-panel"
                        id={'radio-3'}
                        onChange={() => {
                            setCheckedItem('3');
                            setIsSetCustomLogo(true);
                        }}
                    />
                </div>
            );
        },
    },

    {
        name: 'Branded Templates - Colour selection',
        category: 'Custom CSS',
        component: () => {
            const [checkedItem, setCheckedItem] = useState('');

            return (
                <div
                    className="c-preview-color"
                    style={{
                        display: 'flex',
                        height: '5rem',
                        gap: '8px',
                    }}>
                    <Choice
                        appearance="base-panel"
                        ariaLabel="Reuse"
                        type="radio"
                        disabled={false}
                        checked={checkedItem === '1'}
                        label={
                            <div className="c-branded-templates-color__label" style={{backgroundColor: '#ed6f3e'}}>
                                <p className="c-branded-templates-color__label-color">ED6f3E</p>
                                <p className="c-branded-templates-color__label-text">Aa</p>
                            </div>
                        }
                        name="radio-panel"
                        id={'radio-1'}
                        onChange={() => {
                            setCheckedItem('1');
                        }}
                    />
                    <Choice
                        appearance="base-panel"
                        ariaLabel="Template"
                        type="radio"
                        disabled={false}
                        checked={checkedItem === '2'}
                        label={
                            <div className="c-branded-templates-color__label" style={{backgroundColor: '#3ec4ed'}}>
                                <p className="c-branded-templates-color__label-color">3EC4ED</p>
                                <p className="c-branded-templates-color__label-text">Aa</p>
                            </div>
                        }
                        name="radio-panel"
                        id={'radio-2'}
                        onChange={() => {
                            setCheckedItem('2');
                        }}
                    />
                    <Choice
                        appearance="base-panel"
                        ariaLabel="Template"
                        type="radio"
                        disabled={false}
                        checked={checkedItem === '3'}
                        label={
                            <div className="c-branded-templates-color__label" style={{backgroundColor: '#63D455'}}>
                                <p className="c-branded-templates-color__label-color">63D455</p>
                                <p className="c-branded-templates-color__label-text">Aa</p>
                            </div>
                        }
                        name="radio-panel"
                        id={'radio-3'}
                        onChange={() => {
                            setCheckedItem('3');
                        }}
                    />
                </div>
            );
        },
    },
    {
        name: 'Indeterminate checkbox only',
        category: 'Checkbox',
        component: () => <IndeterminateContainer />,
    },
];

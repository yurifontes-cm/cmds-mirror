import React, {Component, PureComponent, useState} from 'react';

import {Choice, ChoiceGroup} from '../src';
import uuid from 'uuid';
import {Spacing} from '@cmds/spacing';
import {ThemeSwitcher} from '@cmds/theme-switcher';
import {CopyIcon} from '@cmds/icon';
import {staticExamples} from './StaticExamples';

const StoryOuter = ({children}) => (
    <div className="story-outer">{children}</div>
);

const CheckboxOuter = ({children}) => (
    <div className="checkbox-outer">{children}</div>
);

interface RenderProps {
    radioKey: string | null;
    checkbox: {};
    toggleRadio: (radioKey: string) => (event: React.FormEvent<HTMLInputElement>) => void;
    handleCheckboxChange: (event: React.FormEvent<HTMLInputElement>) => void;
}

type RenderCallback = (args: RenderProps) => JSX.Element;

type State = {
    radioKey: null | string;
    checkbox: {};
};

interface Props {
    children: RenderCallback;
}

class StatePanel extends Component<Props, State> {
    constructor(props) {
        super(props);
        this.state = {
            radioKey: null,
            checkbox: {},
            checked: '2',
        };
    }

    toggleRadio = (key: string) => (event: React.FormEvent<HTMLInputElement>) => {
        this.setState(() => {
            return {
                checked: key,
            };
        });
    };

    handleCheckboxChange = (event: React.FormEvent<HTMLInputElement>) => {
        const target = event.target;
        const value = target.checked;
        const name = target.name;

        this.setState({
            checkbox: {
                [name]: value,
            },
        });
    };

    render() {
        const {children: render} = this.props;
        const {radioKey, checkbox, checked} = this.state;

        return render({
            radioKey,
            checkbox,
            checked,
            toggleRadio: this.toggleRadio,
            handleCheckboxChange: this.handleCheckboxChange,
        });
    }
}

interface StatefulProps {}

type StatefulState = {
    codename: null | string;
};

// eslint-disable-next-line react/no-multi-comp
class StatefulChoicePanelGroup extends Component<StatefulProps, StatefulState> {
    constructor(props) {
        super(props);
        this.state = {
            codename: null,
        };
    }
    render() {
        const {codename} = this.state;

        return (
            <div>
                {['alpha', 'bravo', 'charlie'].map((el) => {
                    return (
                        <Choice
                            checked={el === codename}
                            name="foo"
                            label={el}
                            id={el}
                            key={el}
                            onChange={(evt) => {
                                const {currentTarget} = evt;
                                return this.setState({codename: currentTarget.id});
                            }}
                            type="radio"
                            appearance="panel"
                        />
                    );
                })}
            </div>
        );
    }
}

class ChoiceGroupContainer extends Component {
    constructor(props) {
        super(props);

        this.state = {
            counter: 0,
        };
    }

    onChange = (activeCheckboxes) => {
        let counter = 0;

        for (let key in activeCheckboxes) {
            activeCheckboxes[key] && counter++;
        }

        this.setState(() => ({
            counter,
        }));
    };

    render() {
        const {counter} = this.state;

        return (
            <Spacing type="children" size="large">
                <div>
                    <ChoiceGroup id="parent1" label="Supposedly unique foods" onChange={this.onChange}>
                        <Choice type="checkbox" id="child1" label="Potato" defaultChecked={true} />
                        <Choice type="checkbox" id="child2" label="Green eggs" defaultChecked={true} />
                        <Choice type="checkbox" id="child3" label="Ham" />
                        <Choice type="checkbox" id="child4" label="Proscuitto Chilli Eggs" defaultChecked={true} />
                        <Choice type="checkbox" id="child5" label="Vegan Matcha Bowl" defaultChecked={true} />
                        <Choice type="checkbox" id="child6" label="Tonkotsu Ramen" />
                        <Choice
                            type="checkbox"
                            id="child7"
                            label="Passionfruit and Mango Smoothie"
                            defaultChecked={true}
                        />
                        <Choice type="checkbox" id="child8" label="Spaghetti carbonara" />
                        <Choice type="checkbox" id="child9" label="Supreme pizza" defaultChecked={true} />
                        <Choice type="checkbox" id="child10" label="Nasi goreng" defaultChecked={true} />
                    </ChoiceGroup>
                    <ChoiceGroup id="parent2" label="Drinks" onChange={this.onChange}>
                        <Choice type="checkbox" id="child11" label="Slurm" />
                        <Choice type="checkbox" id="child12" label="Coca Cola" />
                        <Choice type="checkbox" id="child13" label="Boba" defaultChecked={true} />
                    </ChoiceGroup>
                </div>
                <p>Count {counter}</p>
            </Spacing>
        );
    }
}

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

const controls = [
    {
        name: 'Type',
        id: 'type',
        type: 'union',
        values: [
            {
                name: 'Radio',
                id: 'radio',
                disableRule: (exampleState: any) => {
                    return exampleState.appearance === 'list' || exampleState.isCheckboxVisible === true;
                },
            },
            {
                name: 'Checkbox',
                id: 'checkbox',
            },
        ],
    },
    {
        name: 'Appearance',
        id: 'appearance',
        type: 'union',
        values: [
            {
                name: 'None',
                id: 'none',
                disableRule: (exampleState: any) => {
                    return exampleState.isCheckboxVisible === true;
                },
            },
            {
                name: 'List',
                id: 'list',
                disableRule: (exampleState: any) => {
                    return exampleState.type === 'radio' || exampleState.isCheckboxVisible === true;
                },
                enableRule: (event: any, exampleState: any) => {
                    return {type: 'checkbox'};
                },
            },
            {
                name: 'Panel',
                id: 'panel',
                disableRule: (exampleState: any) => {
                    return exampleState.isCheckboxVisible === true;
                },
            },
            {
                name: 'Compact panel',
                id: 'compact-panel',
            },
            {
                name: 'Base panel',
                id: 'base-panel',
                disableRule: (exampleState: any) => {
                    return exampleState.isCheckboxVisible === true;
                },
            },
        ],
    },

    {
        name: 'Attributes',
        id: 'attributes',
        type: 'options',
        values: [
            {
                name: 'Checkbox visible',
                id: 'isCheckboxVisible',
                disableRule: (exampleState: any) => {
                    return exampleState.type === 'radio' || exampleState.appearance !== 'compact-panel';
                },
            },
            {
                name: 'Horizontal',
                id: 'isHorizontal',
            },
        ],
    },
];

const controlSetup = {
    controls,
    defaultState: {
        appearance: 'none',
        type: 'checkbox',
        isCheckboxVisible: false,
        isHorizontal: false,
    }
}



const InteractiveExample = ({controlState: exampleState}) => {

    const [checkedItems, setCheckedItems] = useState([]);

    const [checkedRadio, setCheckedRadio] = useState('');

    const isChecked = (id: string) => {
        return exampleState.type === 'radio' ? checkedRadio === id : checkedItems.includes(id);
    };

    const toggleChecked = (id: string) => {
        if (exampleState.type === 'radio') {
            setCheckedRadio(id);
            return undefined;
        }

        const hasChecked = checkedItems.includes(id);

        return hasChecked
            ? setCheckedItems(checkedItems.filter((item) => item !== id))
            : setCheckedItems(checkedItems.concat(id));
    };

    const horizontalParentStyles = {
        width: '700px',
        display: 'grid',
        gridGap: '8px',
        gridTemplateColumns: '1fr 1fr 1fr',
    };

    const parentStyles = exampleState.isHorizontal
        ? horizontalParentStyles
        : {display: 'grid', gridGap: '8px', width: '350px'};


    return (
        <div style={parentStyles}>
                                {exampleState.appearance === 'base-panel' ? (
                                    <React.Fragment>
                                        <div>
                                            <Choice
                                                {...{
                                                    type: exampleState.type,
                                                }}
                                                appearance="base-panel"
                                                checked={isChecked('1')}
                                                onChange={() => {
                                                    toggleChecked('1');
                                                }}
                                                name="campaign-creation"
                                                label={
                                                    <div
                                                        style={{
                                                            alignItems: 'center',
                                                            display: 'flex',
                                                            flexDirection: 'column',
                                                        }}>
                                                        <Spacing between="small">
                                                            <CopyIcon size="base" />
                                                            <h2 className="cmds-typography-subtitle">
                                                                Reuse a past email
                                                            </h2>
                                                            <p className="cmds-font-size--small">
                                                                Perfect for saving time if this email is similar to a
                                                                previous one.
                                                            </p>
                                                        </Spacing>
                                                    </div>
                                                }
                                                id="example-choice-1"
                                            />
                                        </div>
                                        <div>
                                            <Choice
                                                {...{
                                                    type: exampleState.type,
                                                }}
                                                checked={isChecked('2')}
                                                appearance="base-panel"
                                                onChange={() => {
                                                    toggleChecked('2');
                                                }}
                                                name="campaign-creation"
                                                label={
                                                    <div
                                                        style={{
                                                            alignItems: 'center',
                                                            display: 'flex',
                                                            flexDirection: 'column',
                                                        }}>
                                                        <Spacing between="small">
                                                            <CopyIcon size="base" />
                                                            <h2 className="cmds-typography-subtitle">Use a template</h2>
                                                            <p className="cmds-font-size--small">
                                                                Browse your saved templates or get started with one of
                                                                our themes.
                                                            </p>
                                                        </Spacing>
                                                    </div>
                                                }
                                                id="example-choice-2"
                                            />
                                        </div>
                                        <div>
                                            <Choice
                                                {...{
                                                    type: exampleState.type,
                                                }}
                                                checked={isChecked('3')}
                                                appearance="base-panel"
                                                onChange={() => {
                                                    toggleChecked('3');
                                                }}
                                                name="campaign-creation"
                                                label={
                                                    <div
                                                        style={{
                                                            alignItems: 'center',
                                                            display: 'flex',
                                                            flexDirection: 'column',
                                                        }}>
                                                        <Spacing between="small">
                                                            <CopyIcon size="base" />
                                                            <h2 className="cmds-typography-subtitle">
                                                                Plain text email
                                                            </h2>
                                                            <p className="cmds-font-size--small">
                                                                Keep things simple and personal with a text-only email.
                                                            </p>
                                                        </Spacing>
                                                    </div>
                                                }
                                                id="example-choice-3"
                                            />
                                        </div>
                                    </React.Fragment>
                                ) : (
                                    <React.Fragment>
                                        <div>
                                            <Choice
                                                {...{
                                                    appearance: exampleState.appearance,
                                                    type: exampleState.type,
                                                    isCheckboxVisible: exampleState.isCheckboxVisible,
                                                }}
                                                checked={isChecked('1')}
                                                onChange={() => {
                                                    toggleChecked('1');
                                                }}
                                                name="edibles"
                                                label="Apples"
                                                id="example-choice-1"
                                            />
                                        </div>
                                        <div>
                                            <Choice
                                                {...{
                                                    appearance: exampleState.appearance,
                                                    type: exampleState.type,
                                                    isCheckboxVisible: exampleState.isCheckboxVisible,
                                                }}
                                                checked={isChecked('2')}
                                                onChange={() => {
                                                    toggleChecked('2');
                                                }}
                                                name="edibles"
                                                label="Pears"
                                                id="example-choice-2"
                                            />
                                        </div>
                                        <div>
                                            <Choice
                                                {...{
                                                    appearance: exampleState.appearance,
                                                    type: exampleState.type,
                                                    isCheckboxVisible: exampleState.isCheckboxVisible,
                                                }}
                                                checked={isChecked('3')}
                                                onChange={() => {
                                                    toggleChecked('3');
                                                }}
                                                name="edibles"
                                                label="Bananas"
                                                id="example-choice-3"
                                            />
                                        </div>
                                    </React.Fragment>
                                )}
                            </div>
    );
}

const examples = [
    {
        name: 'Interactive',
        category: 'Interactive',
        component: InteractiveExample,
        controlSetup,
    },
    ...staticExamples,
];

export {examples};

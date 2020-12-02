import React, {Component, useState} from 'react';

import {EditInline} from '../src';

interface RenderProps {
    textValue: string;
    isEditable: boolean;
    editTextValue: (event: React.FormEvent<HTMLInputElement>) => void;
    enterEditMode: () => void;
    exitEditMode: () => void;
}

type RenderCallback = (args: RenderProps) => JSX.Element;

type State = {
    textValue: string;
    isEditable: boolean;
};

interface Props {
    children: RenderCallback;
}

class StateContainer extends Component<Props, State> {
    constructor(props) {
        super(props);
        this.state = {
            textValue: 'bob',
            isEditable: false,
        };
    }

    editTextValue = (event: React.FormEvent<HTMLInputElement>) => {
        const {target} = event;
        const domTarget = target as HTMLInputElement;

        const {value} = domTarget;

        this.setState(() => {
            return {
                textValue: value,
            };
        });
    };

    enterEditMode = () => {
        this.setState(() => {
            return {
                isEditable: true,
            };
        });
    };

    exitEditMode = () => {
        this.setState(() => {
            return {
                isEditable: false,
            };
        });
    };

    render() {
        const {children: render} = this.props;
        const {textValue, isEditable} = this.state;

        return render({
            textValue,
            isEditable,
            editTextValue: this.editTextValue,
            enterEditMode: this.enterEditMode,
            exitEditMode: this.exitEditMode,
        });
    }
}

const DoubleEdit = () => (
    <div style={{padding: '2rem', display: 'flex', alignItems: 'flex-start', border: '1px solid #000'}}>
        <StateContainer>
            {({textValue, editTextValue}) => (
                <EditInline
                    label="editable text"
                    editButtonText="Rename"
                    id="default"
                    onChange={editTextValue}
                    value={textValue}
                />
            )}
        </StateContainer>
        <EditInline label="editable text" editButtonText="Rename" id="default" onChange={() => {}} value={'bob'} />
    </div>
);

interface InlineChild {
    onCommitEditable?: () => {};
}

const EditInlineChild = ({onCommitEditable}: InlineChild) => (
    <div>
        <button onClick={onCommitEditable}>Save</button>
    </div>
);

const InteractiveExample = ({controlState: exampleState}) => {

    const [inputState, setInputState] = useState('My first campaign');

    return (
        <EditInline
            editButtonText="Rename"
            id="default"
            label="Name your campaign"
            onChange={(event) => {
                const {currentTarget} = event;
                setInputState(currentTarget.value);
            }}
            value={inputState}
            isInvalid={exampleState.isInvalid}
        />
    )
}

const controls = [
    {
        name: 'Variants',
        id: 'variants',
        type: 'options',
        values: [
            {
                name: 'Invalid state',
                id: 'isInvalid',
            },
        ],
    },
];

const controlSetup = {
    controls,
    defaultState: {
        isInvalid: false,
    }
}

const examples = [
    {
        name: 'Interactive',
        category: 'Interactive',
        component: InteractiveExample,
        controlSetup,

    },
    {
        name: 'Default',
        component: () => (
            <div style={{padding: '2rem'}}>
                <StateContainer>
                    {({textValue, editTextValue}) => (
                        <EditInline
                            label="editable text"
                            editButtonText="Rename"
                            id="default"
                            onChange={editTextValue}
                            value={textValue}
                        />
                    )}
                </StateContainer>
            </div>
        ),
    },
    {
        name: 'Double edit',
        component: DoubleEdit,
    },
    {
        name: 'Emit changes to console',
        component: () => (
            <EditInline
                label="editable text"
                editButtonText="Rename"
                id="default"
                onEditableChange={(changeObj) => {
                    console.log('change: ', changeObj);
                }}
                onChange={() => {}}
                value={'Click the button'}
            />
        ),
    },
    {
        name: 'With children',
        component: () => (
            <div>
                <EditInline
                    label="editable text"
                    editButtonText="Rename"
                    id="default"
                    onEditableChange={(changeObj) => {
                        console.log('change: ', changeObj);
                    }}
                    onChange={() => {}}
                    value={'Click the button'}>
                    <EditInlineChild />
                </EditInline>
            </div>
        ),
    },
];

export {examples};

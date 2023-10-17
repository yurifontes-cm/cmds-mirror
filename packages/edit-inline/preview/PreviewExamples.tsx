import React, {Component} from 'react';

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

const controls = [];

const controlSetup = {
    controls,
    defaultState: {
        isInvalid: false,
        type: 'confirm',
        hasButtonText: true,
    },
}


const DefaultEdit = () => (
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
);

const ConsoleChanges = () => (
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
);

const WithChildren = () => (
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
);

const examples = [
    {
        name: 'Default',
        category: 'Default',
        component: DefaultEdit,
        controlSetup,
    },
    {
        name: 'DoubleEdit',
        category: 'Default',
        component: DoubleEdit,
        controlSetup,
    },
    {
        name: 'Consolechanges',
        category: 'Default',
        component: ConsoleChanges,
        controlSetup,
    },
    {
        name: 'WithChildren',
        category: 'Default',
        component: WithChildren,
        controlSetup,
    },
];

export {examples};
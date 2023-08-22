import React, {Component, useState} from 'react';

const controls = [
];

const controlSetup = {
    controls,
    defaultState: {},
};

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
    onSave: () => void;
    onCancel: () => void;
}

const EditInlineChild = ({onCancel, onSave}: InlineChild) => (
    <div>
        <button onClick={onSave}>Save</button>
        <button onClick={onCancel}>Cancel</button>
    </div>
);

const ExampleWithChildren = () => {

    const [tempTextValue, setTempTextValue] = useState('what');

    const [savedTextValue, setSavedTextValue] = useState('what');
    const [isEditable, setEditable] = useState(false);

    return (
        <div>
                <EditInline
                    isControlledOpen={isEditable}
                    label="editable text"
                    editButtonText="Rename"
                    id="default"
                    onEditableChange={(changeObj) => {

                        console.log('changeObj: ', changeObj);
                        const {editable} = changeObj;

                        if (editable === true) {
                            setEditable(editable);
                        }

                    }}
                    onChange={(event) => {
                        setTempTextValue(event.currentTarget.value);
                    }}
                    value={isEditable ? tempTextValue : savedTextValue}>
                    <EditInlineChild
                        onSave={() => {
                        setSavedTextValue(tempTextValue);
                        setEditable(false);
                    }} onCancel={() => {
                        setEditable(false);
                    }} />
                </EditInline>
            </div>
    )
}


export const staticExamples = [
    {
        controlSetup,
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
        controlSetup,
        name: 'Double edit',
        component: DoubleEdit,
    },
    {
        controlSetup,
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
        controlSetup,
        name: 'With children',
        component: () => (
            <ExampleWithChildren />
        ),
    },
];

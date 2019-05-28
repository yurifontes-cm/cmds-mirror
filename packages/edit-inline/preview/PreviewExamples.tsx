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
            {({textValue, editTextValue, isEditable, enterEditMode, exitEditMode}) => (
                <EditInline
                    label="editable text"
                    editButtonText="Rename"
                    id="default"
                    isEditable={isEditable}
                    onCancelEditable={exitEditMode}
                    onChange={editTextValue}
                    onEnterEditable={enterEditMode}
                    value={textValue}
                />
            )}
        </StateContainer>
        <EditInline
            label="editable text"
            editButtonText="Rename"
            id="default"
            isEditable={false}
            onCancelEditable={() => {}}
            onChange={() => {}}
            onEnterEditable={() => {}}
            value={'bob'}
        />
    </div>
);

const examples = [
    {
        name: 'Default',
        component: () => (
            <div style={{padding: '2rem'}}>
                <StateContainer>
                    {({textValue, editTextValue, isEditable, enterEditMode, exitEditMode}) => (
                        <EditInline
                            label="editable text"
                            editButtonText="Rename"
                            id="default"
                            isEditable={isEditable}
                            onCancelEditable={exitEditMode}
                            onChange={editTextValue}
                            onEnterEditable={enterEditMode}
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
];

export {examples};

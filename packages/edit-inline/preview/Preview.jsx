import React, { Component } from 'react';
import { ReactPreviewApp } from '@cm-utils/react-preview-app';
import './Preview.css';
import '@cm-utils/react-preview-app/dist/component.css';
import '@cm-utils/polyfills';

import { EditInline } from '../src/index.js';

class StateContainer extends Component {
    constructor() {
        super();
        this.state = {
            textValue: 'bob',
            isEditable: false
        };
    }

    editTextValue = e => {
        const { target } = e;

        const { value } = target;

        this.setState(() => {
            return {
                textValue: value
            };
        });
    };

    enterEditMode = () => {
        this.setState(() => {
            return {
                isEditable: true
            };
        });
    };

    exitEditMode = () => {
        this.setState(() => {
            return {
                isEditable: false
            };
        });
    };

    render() {
        const { children: render } = this.props;
        const { textValue, isEditable } = this.state;

        return render({
            textValue,
            isEditable,
            editTextValue: this.editTextValue,
            enterEditMode: this.enterEditMode,
            exitEditMode: this.exitEditMode
        });
    }
}

class Preview extends Component {
    render() {
        return <ReactPreviewApp examples={examples} />;
    }
}

const examples = [
    {
        name: 'Default',
        component: () => <div style={{ padding: '2rem' }}>
        <StateContainer>
            {({ textValue, editTextValue, isEditable, enterEditMode, exitEditMode }) => (
                <EditInline
                    editButtonText="Rename"
                    id="default"
                    isEditable={isEditable}
                    onCancelEditable={exitEditMode}
                    onChange={editTextValue}
                    onEnterEditable={enterEditMode}
                    textValue={textValue}
                />
            )}
        </StateContainer>
    </div>
    }
];

export { Preview };

import React, {Component} from 'react';

import { storiesOf } from '@storybook/react';
import { action } from '@storybook/addon-actions';
import { linkTo } from '@storybook/addon-links';

import '@cm-utils/polyfills';
import './stories.scss';
import '../../../storybook/common.scss';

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

storiesOf('EditInline', module).add('default', () => (
    <div style={{ padding: '2rem' }}>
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
));

// storiesOf('EditInline', module).add('basic', () => (
//     <div style={{padding: '2rem'}}>
//         <EditInline editableText="My new Segment"
//             editableTextTitle="Edit"
//             onSave={() => {}}
//             showSaveButton={false}
//             textValue="Save"
//         />
//     </div>
// ));

// storiesOf('EditInline', module).add('show save button', () => (
//     <div style={{padding: '2rem'}}>
//         <EditInline editableText="My new Segment"
//             editableTextTitle="Edit"
//             onSave={() => {}}
//             showSaveButton={true}
//             textValue="Save"
//         />
//     </div>
// ));

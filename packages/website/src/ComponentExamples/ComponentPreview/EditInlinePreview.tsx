import React, {Component} from 'react';
import {Input} from '@cmds/input';
import {EditInline} from '@cmds/edit-inline';

class StateContainer extends Component {
    constructor() {
        super();
        this.state = {
            textValue: 'My campaign name',
            isEditable: false,
        };
    }

    editTextValue = e => {
        const {target} = e;

        const {value} = target;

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

const EditInlinePreview = () => (
    <React.Fragment>
        <StateContainer>
            {({textValue, editTextValue, isEditable, enterEditMode, exitEditMode}) => (
                <EditInline
                    editButtonText="Rename"
                    id="default"
                    isEditable={isEditable}
                    label="editable text"
                    onCancelEditable={exitEditMode}
                    onChange={editTextValue}
                    onEnterEditable={enterEditMode}
                    value={textValue}
                />
            )}
        </StateContainer>
    </React.Fragment>
);

export {EditInlinePreview};

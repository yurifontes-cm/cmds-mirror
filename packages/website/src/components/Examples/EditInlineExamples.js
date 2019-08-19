import React, {Component} from 'react';
import {EditInline} from '@cmds/edit-inline';
import {Spacing} from '@cmds/spacing';
import {CodeBlock} from '~components/CodeBlock';

class StateContainer extends Component {
    constructor() {
        super();
        this.state = {
            textValue: 'Bob Dylan',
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

const EditInlineExamples = () => (
    <React.Fragment>
        <Spacing type="inside-vertical" size="small">
            <Spacing type="children">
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
                <CodeBlock>
{`<StateContainer>
    {({textValue, editTextValue, isEditable, enterEditMode}) => (
        <EditInline
            editButtonText="Rename"
            id="default"
            isEditable={isEditable}
            onCancelEditable={exitEditMode}
            onChange={editTextValue}
            onEnterEditable={enterEditMode}
            value={textValue}
        />
    )}
</StateContainer>`}
                </CodeBlock>
            </Spacing>
        </Spacing>
    </React.Fragment>
);

export {EditInlineExamples};

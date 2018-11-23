import React, {Component} from 'react';
import {EditInline} from '@cmds/edit-inline';
import {CodeBlock} from '~components/CodeBlock';

class StateContainer extends Component {
    constructor() {
        super();
        this.state = {
            textValue: 'bob',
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
    <div>
        <div>
            <div className="doc-o-container">
                <input className="c-codeblock-action"
                    id="default"
                    type="checkbox" />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">Default</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger"
                            htmlFor="default">
                            ＜<span>⁄</span>＞
                        </label>
                    </div>
                </div>
                <div className="c-codeblock-target">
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
    textValue={textValue}
/>)}
</StateContainer>
`}
                    </CodeBlock>
                </div>
            </div>
            <div className="cmds-grid--doc">
                <StateContainer>
                    {({textValue, editTextValue, isEditable, enterEditMode, exitEditMode}) => (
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
        </div>
    </div>
);

export {EditInlineExamples};

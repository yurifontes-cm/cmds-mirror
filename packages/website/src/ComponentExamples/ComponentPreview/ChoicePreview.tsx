import React, {Component} from 'react';
import {Choice} from '@cmds/choice';
import {Spacing} from '@cmds/spacing';

class StateContainer extends Component {
    constructor() {
        super();
        this.state = {
            checked: '2',
        };
    }

    onChange = (activeCheckboxes) => {
        for (const key in activeCheckboxes) {
            activeCheckboxes[key];
        }
    }

    toggleCheck = (key: string) => (event: React.FormEvent<HTMLInputElement>) => {
        this.setState(() => {
            return {
                checked: key
            };
        });
    };

    render() {
        const {children: render} = this.props;

        const {
            checked,
        } = this.state;

        return render({
            onChange: this.onChange,
            toggleCheck: this.toggleCheck,
            checked,
        });
    }
}

const ChoicePreview = () => (
    <Spacing childrenSize="medium">
        <div>
            <Spacing outsideSize="small">
                <h4 className="doc-h4">Radio type</h4>
            </Spacing>
            <Choice
                defaultChecked={true}
                id="preview-apple"
                label="Apples"
                name="fruit"
            />
            <Choice
                id="preview-pear"
                label="Pears"
                name="fruit"
            />
        </div>
        <div>
            <Spacing outsideSize="small">
                <h4 className="doc-h4">Checkbox type</h4>
            </Spacing>
            <StateContainer>
                {({handleCheckboxChange, checkbox}) => {
                    return (
                        <div>
                            <Choice
                                type="checkbox"
                                name="checkboxes"
                                label="Ur Life One Night"
                                id="preview-checkbox-1"
                                onChange={handleCheckboxChange}
                            />
                            <Choice
                                type="checkbox"
                                name="checkboxes"
                                label="Can’t Keep Checking My Phone"
                                id="preview-checkbox-2"
                                onChange={handleCheckboxChange}
                            />
                            <Choice
                                type="checkbox"
                                name="checkboxes"
                                label="Extreme Wealth and Casual Cruelty"
                                id="preview-checkbox-3"
                                onChange={handleCheckboxChange}
                            />
                            <Choice
                                type="checkbox"
                                name="checkboxes"
                                label="The World Is Crowded"
                                id="preview-checkbox-4"
                                onChange={handleCheckboxChange}
                            />
                        </div>
                    );
                }}
            </StateContainer>
        </div>
        <div>
            <Spacing outsideSize="small">
                <h4 className="doc-h4">Panel appearance</h4>
            </Spacing>
            <StateContainer>
                {({toggleCheck, checked}) => {
                    return (
                        <div className="cmds-grid cmds-grid--wrap cmds-grid--fluid cmds-grid--gutter-h-x-small cmds-grid--gutter-v">
                            <div className="cmds-grid-6 cmds-grid__item cmds-grid cmds-grid--fluid">
                                <Choice
                                    appearance="panel"
                                    checked={checked === 'one'}
                                    label="Musician, deceased"
                                    name="radio-panel"
                                    heading="David Bowie"
                                    id="preview-panel-1"
                                    onChange={toggleCheck('one')}
                                />
                            </div>
                            <div className="cmds-grid-6 cmds-grid__item cmds-grid cmds-grid--fluid">
                                <Choice
                                    appearance="panel"
                                    checked={checked === 'two'}
                                    label="Musician, deceased"
                                    defaultChecked={true}
                                    name="radio-panel"
                                    heading="Kurt Cobain"
                                    id="preview-panel-2"
                                    onChange={toggleCheck('two')}
                                />
                            </div>
                            <div className="cmds-grid-6 cmds-grid__item cmds-grid cmds-grid--fluid">
                                <Choice
                                    appearance="panel"
                                    checked={checked === 'three'}
                                    label="Foo Fighters"
                                    name="radio-panel"
                                    heading="Dave Grohl"
                                    id="preview-panel-3"
                                    onChange={toggleCheck('three')}
                                />
                            </div>
                            <div className="cmds-grid-6 cmds-grid__item cmds-grid cmds-grid--fluid">
                                <Choice
                                    appearance="panel"
                                    checked={checked === 'four'}
                                    label="Marianas Trench"
                                    name="radio-panel"
                                    heading="Josh Ramsay"
                                    id="preview-panel-4"
                                    onChange={toggleCheck('four')}
                                />
                            </div>
                        </div>
                    );
                }}
            </StateContainer>
        </div>
    </Spacing>
);

export {ChoicePreview};

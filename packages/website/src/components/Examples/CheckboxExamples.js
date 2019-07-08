import React, {Component} from 'react';
import {Checkbox, CheckboxGroup} from '@cmds/checkbox';
import {Spacing} from '@cmds/spacing';
import {CodeBlock} from '~components/CodeBlock';

class StateContainer extends Component {
    constructor() {
        super();
    }

    onChange = (activeCheckboxes) => {
        for (let key in activeCheckboxes) {
            activeCheckboxes[key];
        }
    }

    render() {
        const {
            children: render,
            // onChange,
        } = this.props;

        return render({
            onChange: this.onChange
        });
    }
}

const CheckboxExamples = () => (
    <React.Fragment>
        <Spacing type="inside-vertical" size="small">
            <Spacing type="children" size="small">
                <div className="cmds-grid cmds-grid--fluid cmds-grid--wrap cmds-grid--gutter-v-4x-large cmds-grid--gutter-h-large">
                    <div className="cmds-grid__item cmds-grid-6">
                        <Spacing type="children">
                            <Checkbox id="book-copy"
                                label="Please send me a copy of the book" />
                            <p className="doc-small-text">Default</p>
                        </Spacing>
                    </div>
                    <div className="cmds-grid__item cmds-grid-6">
                        <Spacing type="children">
                            <Checkbox defaultChecked={true}
                                id="default-checked"
                                label="Pre-checked checkbox" />
                            <p className="doc-small-text">Pre checked</p>
                        </Spacing>
                    </div>
                    <div className="cmds-grid__item cmds-grid-6">
                        <Spacing type="children">
                            <Checkbox disabled={true}
                                id="disabled"
                                label="Disabled checkbox" />
                            <p className="doc-small-text">Disabled</p>
                        </Spacing>
                    </div>
                    <div className="cmds-grid__item cmds-grid-6">
                        <Spacing type="children">
                            <Checkbox
                                checked={true}
                                disabled={true}
                                id="disabled-checked"
                                label="Bring me tacos"
                            />
                            <p className="doc-small-text">Disabled and checked</p>
                        </Spacing>
                    </div>
                    <div className="cmds-grid__item cmds-grid-6">
                        <Spacing type="children">
                                <Checkbox
                                    description="A hauntingly beautiful flavour that will melt in your mouth"
                                    id="required-star"
                                    label="Chocolate"
                                    required={true}
                                    showRequiredStar={true}
                                />
                            <p className="doc-small-text">With description and required star</p>
                        </Spacing>
                    </div>
                    <div className="cmds-grid__item cmds-grid-6">
                        <Spacing type="children">
                            <Checkbox
                                errorMessage="Sorry, but that is not a valid move in Chess"
                                id="invalid"
                                isInvalid={true}
                                label="You cannot do that"
                            />
                            <p className="doc-small-text">Invalid with error message</p>
                        </Spacing>
                    </div>
                </div>
                <CodeBlock>
{`<Checkbox id="book-copy"
    label="Please send me a copy of the book"
/>

<Checkbox defaultChecked={true}
    id="default-checked"
    label="Pre-checked checkbox"
/>

<Checkbox disabled={true}
    id="disabled"
    label="Disabled checkbox"
/>

<Checkbox
    checked={true}
    disabled={true}
    id="disabled-checked"
    label="Bring me tacos"
/>

<Checkbox
    description="A hauntingly beautiful flavour that will melt in your mouth"
    id="required-star"
    label="Chocolate"
    required={true}
    showRequiredStar={true}
/>

<Checkbox
    errorMessage="Sorry, but that is not a valid move in Chess"
    id="invalid"
    isInvalid={true}
    label="You cannot do that"
/>`}
                </CodeBlock>
                <h3 className="doc-h3">Checkbox group</h3>
                <Spacing type="children">
                    <StateContainer>
                        {(onChange) => (
                            <CheckboxGroup
                                id="food-options"
                                label="Select your consumables"
                                onChange={() => {onChange}}
                            >
                                <Checkbox id="food" label="Food" />
                                <Checkbox id="drinks" label="Drinks" />
                                <Checkbox id="dessert" label="Dessert" defaultChecked={true} />
                            </CheckboxGroup>
                        )}
                    </StateContainer>
                    <CodeBlock>
{`<StateContainer>
    {(onChange) => (
        <CheckboxGroup
            id="food-options"
            label="Select your consumables"
            onChange={() => {onChange}}
        >
            <Checkbox id="food" label="Food" />
            <Checkbox id="drinks" label="Drinks" />
            <Checkbox id="dessert" label="Dessert" defaultChecked={true} />
        </CheckboxGroup>
    )}
</StateContainer>`}
                    </CodeBlock>
                </Spacing>
            </Spacing>
        </Spacing>
    </React.Fragment>
);

export {CheckboxExamples};

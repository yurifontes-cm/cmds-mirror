import React from 'react';
import {Typeahead} from '@cmds/typeahead';
import {Button} from '@cmds/button';
import {Spacing} from '@cmds/spacing';
import {CodeBlock} from '~components/CodeBlock';

const names = ['jimmy', 'bob', 'john'];
const TypeaheadExamples = () => (
    <React.Fragment>

        <Spacing insideVerticalSize="small">
            <Spacing childrenSize="base">
                <div className="cmds-grid cmds-grid--fluid cmds-grid--wrap cmds-grid--gutter-h cmds-grid--gutter-v-x-large">
                    <div className="cmds-grid-12 cmds-grid__item">
                        <Spacing childrenSize="base">
                            <Typeahead
                                hideLabel={true}
                                id="items"
                                items={names}
                                onChange={() => {}}
                                onSelect={() => {}}
                            />
                            <p className="doc-small-text">Default Typeahead</p>
                        </Spacing>
                    </div>
                </div>
                <div className="cmds-grid cmds-grid--fluid cmds-grid--wrap cmds-grid--gutter-h cmds-grid--gutter-v-x-large">
                    <div className="cmds-grid-12 cmds-grid__item">
                        <Spacing childrenSize="base">
                            <Typeahead
                                id="choose-mate"
                                items={names}
                                label="Choose your mate"
                                onChange={() => {}}
                                onSelect={() => {}}
                            />
                            <p className="doc-small-text">Typeahead with label</p>
                        </Spacing>
                    </div>
                </div>
                <div className="cmds-grid cmds-grid--fluid cmds-grid--wrap cmds-grid--gutter-h cmds-grid--gutter-v-x-large">
                    <div className="cmds-grid-12 cmds-grid__item">
                        <Spacing childrenSize="base">
                            <Typeahead
                                hideLabel={true}
                                id="enter-text"
                                items={names}
                                placeholder="Enter some text please..."
                            />
                            <p className="doc-small-text">Typeahead with placeholder</p>
                        </Spacing>
                    </div>
                </div>
                <div className="cmds-grid cmds-grid--fluid cmds-grid--wrap cmds-grid--gutter-h cmds-grid--gutter-v-x-large">
                    <div className="cmds-grid-12 cmds-grid__item">
                        <Spacing childrenSize="base">
                            <Typeahead
                                errorMessage="I am invalid"
                                hideLabel={true}
                                id="invalid-typeahead"
                                isInvalid={true}
                                items={names}
                                items={['jimmy', 'bob', 'john']}
                            />
                            <p className="doc-small-text">Typeahead with error</p>
                        </Spacing>
                    </div>
                </div>
                <div className="cmds-grid cmds-grid--fluid cmds-grid--wrap cmds-grid--gutter-h cmds-grid--gutter-v-x-large">
                    <div className="cmds-grid-12 cmds-grid__item">
                        <Spacing childrenSize="base">
                            <Typeahead
                                hideLabel={true}
                                id="names"
                                isDisabled={true}
                                items={names}
                                items={['jimmy', 'bob', 'john']}
                            />
                            <p className="doc-small-text">Disabled Typeahead</p>
                        </Spacing>
                    </div>
                </div>
                <div className="cmds-grid cmds-grid--fluid cmds-grid--wrap cmds-grid--gutter-h cmds-grid--gutter-v-x-large">
                    <div className="cmds-grid-12 cmds-grid__item">
                        <Spacing childrenSize="base">
                            <div className="cmds-grid cmds-grid--fluid">
                                <Typeahead
                                    hideLabel={true}
                                    id="search"
                                    items={names}
                                    onChange={() => {}}
                                    onSelect={() => {}}
                                />
                                <Button>Search</Button>
                            </div>
                            <p className="doc-small-text">Typeahead with button</p>
                        </Spacing>
                    </div>
                </div>
                <CodeBlock>
{`<Typeahead
    hideLabel={true}
    id="items"
    items={names}
    onChange={() => {}}
    onSelect={() => {}}
/>

<Typeahead
    id="choose-mate"
    items={names}
    label="Choose your mate"
    onChange={() => {}}
    onSelect={() => {}}
/>

<Typeahead
    hideLabel={true}
    id="enter-text"
    items={names}
    placeholder="Enter some text please..."
/>

<Typeahead
    errorMessage="I am invalid"
    hideLabel={true}
    id="invalid-typeahead"
    isInvalid={true}
    items={names}
    items={['jimmy', 'bob', 'john']}
/>

<Typeahead
    hideLabel={true}
    id="names"
    isDisabled={true}
    items={names}
    items={['jimmy', 'bob', 'john']}
/>

<div className="cmds-grid cmds-grid--fluid">
    <Typeahead
        hideLabel={true}
        id="search"
        items={names}
        onChange={() => {}}
        onSelect={() => {}}
    />
    <Button>Search</Button>
</div>`}
                </CodeBlock>
            </Spacing>
        </Spacing>
    </React.Fragment>
);

export {TypeaheadExamples};

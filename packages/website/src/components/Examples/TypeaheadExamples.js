import React from 'react';
import {Typeahead} from '@cmds/typeahead';
import {Button} from '@cmds/button';
import {CodeBlockExample} from '~components/CodeBlock';

const names = ['jimmy', 'bob', 'john'];
const TypeaheadExamples = () => (
    <React.Fragment>
        <CodeBlockExample
            codeString={`<Typeahead hideLabel={true}
    items={names}
    onChange={() => {}}
    onSelect={() => {}}
/>`}
            id="typeahead-default"
            title="Default"
        >
            <Typeahead hideLabel={true}
                items={names}
                onChange={() => {}}
                onSelect={() => {}}
            />
        </CodeBlockExample>

        <CodeBlockExample
            codeString={`<Typeahead items={names}
    label="Choose your mate"
    onChange={() => {}}
    onSelect={() => {}}
/>`}
            id="typeahead-with-label"
            title="With label"
        >
            <Typeahead items={names}
                label="Choose your mate"
                onChange={() => {}}
                onSelect={() => {}}
            />
        </CodeBlockExample>

        <CodeBlockExample
            codeString={`<Typeahead hideLabel={true}
    items={names}
    placeholder="Enter some text please..."
/>`}
            id="typeahead-with-placeholder"
            title="With placeholder"
        >
            <Typeahead hideLabel={true}
                items={names}
                placeholder="Enter some text please..."
            />
        </CodeBlockExample>

        <CodeBlockExample
            codeString={`<Typeahead errorMessage="I am invalid"
    hideLabel={true}
    isInvalid={true}
    items={names}
    items={['jimmy', 'bob', 'john']}
/>`}
            id="typeahead-with-error"
            title="With error"
        >
            <Typeahead errorMessage="I am invalid"
                hideLabel={true}
                isInvalid={true}
                items={names}
                items={['jimmy', 'bob', 'john']}
            />
        </CodeBlockExample>

        <CodeBlockExample
            codeString={`<Typeahead hideLabel={true}
    isDisabled={true}
    items={names}
    items={['jimmy', 'bob', 'john']}
/>`}
            id="typeahead-disabled"
            title="Disabled"
        >
            <Typeahead hideLabel={true}
                isDisabled={true}
                items={names}
                items={['jimmy', 'bob', 'john']}
            />
        </CodeBlockExample>

        <CodeBlockExample
            codeString={`<div className="cmds-grid cmds-grid--fluid">
    <Typeahead hideLabel={true}
        items={names}
        onChange={() => {}}
        onSelect={() => {}}
    />
    <Button>Search</Button>
</div>`}
            id="typeahead-with-button"
            title="With button"
        >
            <div className="cmds-grid cmds-grid--fluid">
                <Typeahead hideLabel={true}
                    items={names}
                    onChange={() => {}}
                    onSelect={() => {}}
                />
                <Button>Search</Button>
            </div>
        </CodeBlockExample>
    </React.Fragment>
);

export {TypeaheadExamples};

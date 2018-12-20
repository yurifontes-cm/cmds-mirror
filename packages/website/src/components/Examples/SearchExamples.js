import React from 'react';
import {Search} from '@cmds/search';
import {Button} from '@cmds/button';
import {CodeBlockExample} from '~components/CodeBlock';

const SearchExamples = () => (
    <React.Fragment>
        <CodeBlockExample
            codeString={`<Search label="Default input" />`}
            id="search-default"
            title="Default"
        >
            <Search label="Default input" />
        </CodeBlockExample>

        <CodeBlockExample
            codeString={`<Search
    label="Default with placeholder"
    placeholder="Placeholder"
/>`}
            id="search-placeholder"
            title="Placeholder"
        >
            <Search
                label="Default with placeholder"
                placeholder="Placeholder"
            />
        </CodeBlockExample>

        <CodeBlockExample
            codeString={`<Search
    description="Write in the input"
    label="Default with description"
/>`}
            id="search-description"
            title="Description"
        >
            <Search
                description="Write in the input"
                label="Default with description"
            />
        </CodeBlockExample>

        <CodeBlockExample
            codeString={`<Search
    errorMessage="Uh oh! Spaghettio"
    isInvalid={true}
    label="Default with error"
/>`}
            id="search-error"
            title="Error"
        >
            <Search
                errorMessage="Uh oh! Spaghettio"
                isInvalid={true}
                label="Default with error"
            />
        </CodeBlockExample>

        <CodeBlockExample
            codeString={`<Search
    disabled={true}
    label="Disabled"
/>`}
            id="search-disabled"
            title="Disabled"
        >
            <Search
                disabled={true}
                label="Disabled"
            />
        </CodeBlockExample>

        <CodeBlockExample
            codeString={`<div className="cmds-grid cmds-grid--fluid">
    <Search label="Default input" />
    <Button>Search</Button>
</div>`}
            id="search-button"
            title="With button"
        >
            <div className="cmds-grid cmds-grid--fluid">
                <Search label="Default input" />
                <Button>Search</Button>
            </div>
        </CodeBlockExample>
    </React.Fragment>
);

export {SearchExamples};

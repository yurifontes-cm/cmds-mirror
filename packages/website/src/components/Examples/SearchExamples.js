import React from 'react';
import {Search} from '@cmds/search';
import {Button} from '@cmds/button';
import {CodeBlockExample} from '~components/CodeBlock';

const SearchExamples = () => (
    <React.Fragment>
        <CodeBlockExample
            codeString={`<Search
    id="default-search"
    label="Default input"
/>`}
            id="search-default"
            title="Default"
        >
            <Search
                id="default-search"
                label="Default input"
            />
        </CodeBlockExample>

        <CodeBlockExample
            codeString={`<Search
    id="gallery-search"
    label="Default with placeholder"
    placeholder="Placeholder"
/>`}
            id="search-placeholder"
            title="Placeholder"
        >
            <Search
                id="gallery-search"
                label="Default with placeholder"
                placeholder="Placeholder"
            />
        </CodeBlockExample>

        <CodeBlockExample
            codeString={`<Search
    id="campaign-search"
    description="Write in the input"
    label="Default with description"
/>`}
            id="search-description"
            title="Description"
        >
            <Search
                id="campaign-search"
                description="Write in the input"
                label="Default with description"
            />
        </CodeBlockExample>

        <CodeBlockExample
            codeString={`<Search
    errorMessage="Uh oh! Spaghettio"
    id="report-search"
    isInvalid={true}
    label="Default with error"
/>`}
            id="search-error"
            title="Error"
        >
            <Search
                errorMessage="Uh oh! Spaghettio"
                id="report-search"
                isInvalid={true}
                label="Default with error"
            />
        </CodeBlockExample>

        <CodeBlockExample
            codeString={`<Search
    id="summary-search"
    disabled={true}
    label="Disabled"
/>`}
            id="search-disabled"
            title="Disabled"
        >
            <Search
                disabled={true}
                id="summary-search"
                label="Disabled"
            />
        </CodeBlockExample>

        <CodeBlockExample
            codeString={`<div className="cmds-grid cmds-grid--fluid">
    <Search
        id="quick-search"
        label="Default input"
    />
    <Button>Search</Button>
</div>`}
            id="search-button"
            title="With button"
        >
            <div className="cmds-grid cmds-grid--fluid">
                <Search
                    id="quick-search"
                    label="Default input"
                />
                <Button>Search</Button>
            </div>
        </CodeBlockExample>
    </React.Fragment>
);

export {SearchExamples};

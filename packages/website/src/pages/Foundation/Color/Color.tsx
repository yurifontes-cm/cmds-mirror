import React, {useEffect} from 'react';
import './Color.css';
import {PageHeading} from '../../../components/PageHeading';
import copy from 'clipboard-copy';
import {color as variableColours, globalTokens} from '@cmds/css-internal';

import {ColorSwatch} from './ColorSwatch';

interface ColourItem {
    [key: string]: any;
}

const legacyColours = (variableColours as ColourItem[]).filter((colourSet) => {
    return colourSet.category === 'legacy';
});

const colours = (legacyColours as ColourItem[]).reduce((colourSet, colourMeta) => {
    const {groupName: key} = colourMeta;

    const keyExists = Boolean(colourSet[key]);

    return {
        ...colourSet,
        [key]: [...(keyExists ? [...colourSet[key], colourMeta] : [colourMeta])],
    };
}, {});

const colorTokenCategories = ['Text', 'Background', 'Border'];

const colorTokens = (globalTokens as ColourItem[]).filter((token) => {
    return !token.hidden && colorTokenCategories.includes(token.category);
});

const colorTokensByCategory = colorTokens.reduce((tokenGroups, token) => {
    const {category} = token;

    const tokenGroupExistingCategory = tokenGroups[category];

    const appendedToken = tokenGroupExistingCategory ? [...tokenGroupExistingCategory, token] : [token];

    return {
        ...tokenGroups,
        [category]: appendedToken,
    };
}, {});

const Color = () => {
    useEffect(() => {
        document.title = 'CMDS Website | Color';
    }, []);

    return (
        <div>
            <PageHeading
                title="Color"
                introduction="Our color palette creates visual hierarchy between elements on a page, below are sets of color applied to different aspects of our user interfaces."
            />

            <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gridGap: '0.5rem', marginTop: '48px', borderTop: '1px solid var(--cmds-docs-color-border-other)', paddingTop: '48px', paddingBottom: '20px'}}>

            <div className="cmds-docs-typography cmds-docs-typography--heading-spacing-none" style={{}}>

                <h2 className="cmds-docs-heading-size-large">Typography</h2>

                <div className="cmds-docs-color-column">
                    <ColorSwatch
                        id="primary-text"
                        backgroundColor="#434d5d"
                        color="#fff"
                        size="normal"
                        description="Default text color used everywhere in our application"
                        title="Primary text grey"
                    />

                    <ColorSwatch
                        id="text-primary-alternate"
                        backgroundColor="#717a8a"
                        color="#fff"
                        size="normal"
                        description="Alternative text color, darker"
                        title="Secondary text grey"
                    />

                    <ColorSwatch
                        id="text-medium-alternate"
                        backgroundColor="#8e9aad"
                        color="#fff"
                        size="normal"
                        description="Alternative text color, medium"
                        title="Tertiary text grey medium"
                    />

                    <ColorSwatch
                        id="text-light-alternate"
                        backgroundColor="#a5afbe"
                        color="#000"
                        size="normal"
                        title="Secondary text grey light"
                        description="Alternative text color, light"
                        />

                    <ColorSwatch
                        id="text-inactive"
                        backgroundColor="#bcc3ce"
                        color="#000"
                        size="normal"
                        description="Inactive text color"
                        title="Inactive text"
                    />

                </div>
            </div>

            <div className="cmds-docs-typography cmds-docs-typography--heading-spacing-none">
                <h2>Feedback</h2>
                <div>
                <div className="cmds-docs-color-column">
                        <ColorSwatch
                            id="stateful-focus-blue"
                            backgroundColor="#509cf6"
                            color="rgba(255,255,255,0.9)"
                            size="normal"
                            title="Focus"
                            description="Focus blue"
                        />
                        <ColorSwatch
                            id="stateful-selected-blue"
                            backgroundColor="#a2c6fa"
                            color="rgba(0,0,0,0.8)"
                            size="normal"
                            title="Focus selected and active"
                            description="Selected and active"
                        />
                        <ColorSwatch
                            id="stateful-selected-light"
                            backgroundColor="#d1e2fc"
                            color="rgba(0,0,0,0.8)"
                            size="normal"
                            title="Focus selected light"
                            description="Selected"
                        />
                        <ColorSwatch
                            id="stateful-highlight"
                            backgroundColor="#f0f4fa"
                            color="rgba(0,0,0,0.8)"
                            size="normal"
                            title="Focus highlight"
                            description="Highlight"
                        />
                        <ColorSwatch
                            id="stateful-focus-red"
                            backgroundColor="#dd362a"
                            color="rgba(255,255,255,0.8)"
                            size="normal"
                            title="Focus error"
                            description="Focus error"
                        />
                    </div>
                </div>
            </div>

            <div className="cmds-docs-typography cmds-docs-typography--heading-spacing-none">
                <h2>Links</h2>
                <div>
                <div className="cmds-docs-color-column">
                        <ColorSwatch
                            id="primary-link"
                            backgroundColor="#428cf4"
                            color="rgba(255,255,255,0.9)"
                            size="normal"
                            description="Primary link style"
                            title="Primary"
                        />

                        <ColorSwatch
                            id="secondary-link"
                            backgroundColor="#717a8a"
                            color="rgba(255,255,255,0.8)"
                            size="normal"
                            description="Secondary link style"
                            title="Secondary"
                        />
                        <ColorSwatch
                            id="destructive-link"
                            backgroundColor="#dd362a"
                            color="rgba(255,255,255,0.8)"
                            size="normal"
                            title="Destructive"
                            description="Destructive link style"
                        />
                    </div>


                </div>


            </div>



            </div>

            <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gridGap: '0.5rem', borderTop: '1px solid var(--cmds-docs-color-border-other)', paddingTop: '48px', paddingBottom: '20px'}}>

            <div className="cmds-docs-typography cmds-docs-typography--heading-spacing-none">
                <h2>Backgrounds</h2>
                <div className="cmds-docs-color-column">
                    <ColorSwatch
                        id="main-bg-color"
                        backgroundColor="#fff"
                        color="rgba(0,0,0,0.8)"
                        size="normal"
                        description="Background white color"
                        title="Background white"
                        style={{border: '1px solid #ddd'}}
                    />
                    <ColorSwatch
                        id="background-dark"
                        backgroundColor="#434d5d"
                        color="rgba(255,255,255,0.8)"
                        size="normal"
                        title="Background grey dark"
                        description="Background grey dark"
                    />
                    <ColorSwatch
                        id="background-medium"
                        backgroundColor="#e9ebef"
                        color="rgba(0,0,0,0.8)"
                        size="normal"
                        title="Background grey medium"
                        description="Background grey medium"
                    />
                    <ColorSwatch
                        id="background-light"
                        backgroundColor="#f5f6f8"
                        color="rgba(0,0,0,0.8)"
                        size="normal"
                        title="Background grey light"
                        description="Background grey light"
                    />

                    <ColorSwatch
                        id="background-primary-green"
                        backgroundColor="#61962b"
                        color="rgba(255,255,255,0.8)"
                        size="normal"
                        title="Background green dark"
                        description="Background green dark"
                    />
                    <ColorSwatch
                        id="background-secondary-green"
                        backgroundColor="#81b245"
                        color="rgba(0,0,0,0.8)"
                        size="normal"
                        title="Background green light"
                        description="Background green light"
                    />
                </div>


            </div>

            <div className="cmds-docs-typography cmds-docs-typography--heading-spacing-none">
                <h2>Borders</h2>
                <div className="cmds-docs-color-column">
                    <ColorSwatch
                        id="border-primary"
                        backgroundColor="#d2d7df"
                        color="rgba(0,0,0,0.8)"
                        size="normal"
                        title="Primary border grey"
                        description="Primary border"
                    />
                    <ColorSwatch
                        id="border-tertiary"
                        backgroundColor="#e9ebef"
                        color="rgba(0,0,0,0.8)"
                        size="normal"
                        title="Primary border grey light"
                        description="Border lighter"
                    />
                    <ColorSwatch
                        id="border-secondary"
                        backgroundColor="#c7cdd6"
                        color="rgba(0,0,0,0.8)"
                        size="normal"
                        title="Secondary border grey"
                        description="Border dark"
                    />

                </div>
            </div>



            </div>

            <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gridGap: '0.5rem', borderTop: '1px solid var(--cmds-docs-color-border-other)', paddingTop: '48px', paddingBottom: '20px'}}>
            <div className="cmds-docs-typography cmds-docs-typography--heading-spacing-none">
                <h2>Statuses</h2>
                <div>
                <div className="cmds-docs-color-column">
                        <ColorSwatch
                            id="status-success"
                            backgroundColor="#61962b"
                            color="rgba(255,255,255,0.9)"
                            size="normal"
                            title="Success green"
                            description="Success"
                        />
                        <ColorSwatch
                            id="status-info"
                            backgroundColor="#104ce8"
                            color="rgba(255,255,255,0.8)"
                            size="normal"
                            title="Info blue"
                            description="Info"
                        />
                        <ColorSwatch
                            id="status-error"
                            backgroundColor="#e24437"
                            color="rgba(0,0,0,0.8)"
                            size="normal"
                            title="Error red"
                            description="Error"
                        />
                        <ColorSwatch
                            id="status-warning"
                            backgroundColor="#fb911b"
                            color="rgba(0,0,0,0.8)"
                            size="normal"
                            title="Caution orange"
                            description="Caution"
                        />
                    </div>
                </div>
            </div>
            <div className="cmds-docs-typography cmds-docs-typography--heading-spacing-none">
                <h2>Data visualization</h2>
                <div className="cmds-docs-color-column">
                    <ColorSwatch
                        id="comparison-1"
                        backgroundColor="#cae1fc"
                        color="rgba(0,0,0,0.8)"
                        size="normal"
                        title="Comparison 1 blue"
                        description="Similar data comparison point 1"
                    />
                    <ColorSwatch
                        id="comparison-2"
                        backgroundColor="#96c4fa"
                        color="rgba(0,0,0,0.8)"
                        size="normal"
                        title="Comparison 2 blue"
                        description="Similar data comparison point 2"
                    />
                    <ColorSwatch
                        id="comparison-3"
                        backgroundColor="#509cf6"
                        color="rgba(0,0,0,0.8)"
                        size="normal"
                        title="Comparison 3 blue"
                        description="Similar data comparison point 3"
                    />
                    <ColorSwatch
                        id="comparison-4"
                        backgroundColor="#347df1"
                        color="rgba(0,0,0,0.8)"
                        size="normal"
                        title="Comparison 4 blue"
                        description="Similar data comparison point 4"
                    />
                    <ColorSwatch
                        id="comparison-5"
                        backgroundColor="#104ce8"
                        color="rgba(255,255,255,0.8)"
                        size="normal"
                        title="Comparison 5 blue"
                        description="Similar data comparison point 5"
                    />

                    <ColorSwatch
                        id="positive-bg"
                        backgroundColor="#bae8cf"
                        color="rgba(0,0,0,0.8)"
                        size="normal"
                        title="Positive change background"
                        description="Positive change"
                    />

                    <ColorSwatch
                        id="positive-text"
                        backgroundColor="#016a19"
                        color="rgba(255,255,255,0.8)"
                        size="normal"
                        title="Positive change text"
                        description="Positive change text colour"
                    />

                    <ColorSwatch
                        id="negative-bg"
                        backgroundColor="#f9cbc7"
                        color="rgba(0,0,0,0.8)"
                        size="normal"
                        title="Negative change background"
                        description="Negative change background color"
                    />

                    <ColorSwatch
                        id="negative-text"
                        backgroundColor="#ad0201"
                        color="rgba(255,255,255,0.8)"
                        size="normal"
                        title="Negative change text"
                        description="Negative change text color"
                    />

                    <ColorSwatch
                        id="neutral-bg"
                        backgroundColor="#e9ebef"
                        color="rgba(0,0,0,0.8)"
                        size="normal"
                        title="Neutral change"
                        description="Neutral"
                    />
                </div>
            </div>

            <div className="cmds-docs-typography cmds-docs-typography--heading-spacing-none">
                <h2>Code syntax</h2>
                <div className="cmds-docs-color-column">
                    <ColorSwatch
                        id="syntax-bg-color"
                        backgroundColor="#fff"
                        color="rgba(0,0,0,0.8)"
                        size="normal"
                        title="Code background color white"
                        description="Syntax background color"
                        style={{border: '1px solid #ddd'}}
                    />
                    <ColorSwatch
                        id="syntax-text-color"
                        backgroundColor="#393A34"
                        color="rgba(255,255,255,0.8)"
                        size="normal"
                        title="Code text color grey"
                        description="Default text color"
                    />
                    <ColorSwatch
                        id="syntax-comment-color"
                        backgroundColor="#008000"
                        color="rgba(255,255,255,0.8)"
                        size="normal"
                        title="Code comment text color green"
                        description="Comment color"
                    />

                    <ColorSwatch
                        id="syntax-markup-component-color"
                        backgroundColor="#2B91AF"
                        color="rgba(255,255,255,0.8)"
                        size="normal"
                        title="Code markup text color turquoise"
                        description="Markup component color"
                    />
                    <ColorSwatch
                        id="syntax-attribute-color"
                        backgroundColor="#5675dc"
                        color="rgba(0,0,0,0.8)"
                        size="normal"
                        title="Code attribute text color periwinkle"
                        description="Attribute name color"
                    />
                    <ColorSwatch
                        id="syntax-css-color"
                        backgroundColor="#dc7e56"
                        color="rgba(0,0,0,0.8)"
                        size="normal"
                        title="Code CSS text color rust"
                        description="CSS Color"
                    />
                    <ColorSwatch
                        id="syntax-css-attribute-color"
                        backgroundColor="#8a8b93"
                        color="rgba(0,0,0,0.8)"
                        size="normal"
                        title="Code CSS attribute name text color grey medium"
                        description="CSS Attribute name color"
                    />
                </div>
            </div>
            </div>
            <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', gridGap: '0.5rem', borderTop: '1px solid var(--cmds-docs-color-border-other)', paddingTop: '48px'}}>

            <div className="cmds-docs-typography cmds-docs-typography--heading-spacing-none">
                <h2>Greys</h2>
                <div className="cmds-docs-color-column">
                    <ColorSwatch
                        id="dark-grey"
                        backgroundColor="#5d5d65"
                        color="rgba(255,255,255,0.8)"
                        size="normal"
                        title="Dark grey"
                        description="$cmds-g-color-dark-grey"
                    />
                    <ColorSwatch
                        id="grey"
                        backgroundColor="#8a8b93"
                        color="rgba(255,255,255,0.8)"
                        size="normal"
                        title="Grey"
                        description="$cmds-g-color-grey"
                    />
                    <ColorSwatch
                        id="medium-grey"
                        backgroundColor="#bebec2"
                        color="rgba(0,0,0,0.8)"
                        size="normal"
                        title="Medium grey"
                        description="$cmds-g-color-medium-grey"
                    />
                    <ColorSwatch
                        id="light-grey"
                        backgroundColor="#ececed"
                        color="rgba(0,0,0,0.8)"
                        size="normal"
                        title="Light grey"
                        description="$cmds-g-color-light-grey"
                    />
                    <ColorSwatch
                        id="grey-100"
                        backgroundColor="#f5f6f8"
                        color="rgba(0,0,0,0.8)"
                        size="normal"
                        title="Grey 100"
                        description="$cmds-g-color-grey-100"
                    />
                    <ColorSwatch
                        id="grey-200"
                        backgroundColor="#e9ebef"
                        color="rgba(0,0,0,0.8)"
                        size="normal"
                        title="Grey 200"
                        description="$cmds-g-color-grey-200"
                    />
                    <ColorSwatch
                        id="grey-300"
                        backgroundColor="#d2d7df"
                        color="rgba(0,0,0,0.8)"
                        size="normal"
                        title="Grey 300"
                        description="$cmds-g-color-grey-300"
                    />
                    <ColorSwatch
                        id="grey-400"
                        backgroundColor="#c7cdd6"
                        color="rgba(0,0,0,0.8)"
                        size="normal"
                        title="Grey 400"
                        description="$cmds-g-color-grey-400"
                    />
                    <ColorSwatch
                        id="grey-500"
                        backgroundColor="#bcc3ce"
                        color="rgba(0,0,0,0.8)"
                        size="normal"
                        title="Grey 500"
                        description="$cmds-g-color-grey-500"
                    />
                    <ColorSwatch
                        id="grey-600"
                        backgroundColor="#a5afbe"
                        color="rgba(0,0,0,0.8)"
                        size="normal"
                        title="Grey 600"
                        description="$cmds-g-color-grey-600"
                    />
                    <ColorSwatch
                        id="grey-700"
                        backgroundColor="#8e9aad"
                        color="rgba(0,0,0,0.8)"
                        size="normal"
                        title="Grey 700"
                        description="$cmds-g-color-grey-700"
                    />
                    <ColorSwatch
                        id="grey-800"
                        backgroundColor="#717a8a"
                        color="rgba(255,255,255,0.8)"
                        size="normal"
                        title="Grey 800"
                        description="$cmds-g-color-grey-800"
                    />
                    <ColorSwatch
                        id="grey-900"
                        backgroundColor="#434d5d"
                        color="rgba(255,255,255,0.8)"
                        size="normal"
                        title="Grey 900"
                        description="$cmds-g-color-grey-900"
                    />
                </div>
            </div>
            <div className="cmds-docs-typography cmds-docs-typography--heading-spacing-none">
                <h2>Greens</h2>
                <div className="cmds-docs-color-column">
                    <ColorSwatch
                        id="g-color-green"
                        backgroundColor="#a6dc56"
                        color="rgba(0,0,0,0.8)"
                        size="normal"
                        title="Green"
                        description="$cmds-g-color-green"
                    />
                    <ColorSwatch
                        id="green-300"
                        backgroundColor="#76d1a1"
                        color="rgba(0,0,0,0.8)"
                        size="normal"
                        title="Green 300"
                        description="$cmds-g-color-green-300"
                    />
                    <ColorSwatch
                        id="green-400"
                        backgroundColor="#23c576"
                        color="rgba(0,0,0,0.8)"
                        size="normal"
                        title="Green 400"
                        description="$cmds-g-color-green-400"
                    />
                    <ColorSwatch
                        id="green-500"
                        backgroundColor="#1bb362"
                        color="rgba(0,0,0,0.8)"
                        size="normal"
                        title="Green 500"
                        description="$cmds-g-color-green-500"
                    />
                    <ColorSwatch
                        id="green-600"
                        backgroundColor="#14a553"
                        color="rgba(0,0,0,0.8)"
                        size="normal"
                        title="Green 600"
                        description="$cmds-g-color-green-600"
                    />
                    <ColorSwatch
                        id="green-700"
                        backgroundColor="#0e9843"
                        color="rgba(0,0,0,0.8)"
                        size="normal"
                        title="Green 700"
                        description="$cmds-g-color-green-700"
                    />
                    <ColorSwatch
                        id="green-900"
                        backgroundColor="#016a19"
                        color="rgba(255,255,255,0.8)"
                        size="normal"
                        title="Green 900"
                        description="$cmds-g-color-green-900"
                    />
                    <ColorSwatch
                        id="legacy-green-400"
                        backgroundColor="#97c456"
                        color="rgba(0,0,0,0.8)"
                        size="normal"
                        title="Legacy green 400"
                        description="$cmds-g-legacy-color-green-400"
                    />
                    <ColorSwatch
                        id="legacy-green-500"
                        backgroundColor="#81b245"
                        color="rgba(0,0,0,0.8)"
                        size="normal"
                        title="Legacy green 500"
                        description="$cmds-g-legacy-color-green-500"
                    />
                    <ColorSwatch
                        id="legacy-green-600"
                        backgroundColor="#70a438"
                        color="rgba(0,0,0,0.8)"
                        size="normal"
                        title="Legacy green 600"
                        description="$cmds-g-legacy-color-green-600"
                    />
                    <ColorSwatch
                        id="legacy-green-700"
                        backgroundColor="#61962b"
                        color="rgba(0,0,0,0.8)"
                        size="normal"
                        title="Legacy green 700"
                        description="$cmds-g-legacy-color-green-700"
                    />
                    <ColorSwatch
                        id="legacy-green-800"
                        backgroundColor="#518a1f"
                        color="rgba(255,255,255,0.8)"
                        size="normal"
                        title="Legacy green 800"
                        description="$cmds-g-legacy-color-green-800"
                    />
                    <ColorSwatch
                        id="legacy-green-900"
                        backgroundColor="#30690b"
                        color="rgba(255,255,255,0.8)"
                        size="normal"
                        title="Legacy green 900"
                        description="$cmds-g-legacy-color-green-900"
                    />
                </div>
            </div>

            <div className="cmds-docs-typography cmds-docs-typography--heading-spacing-none">
                <h2>Blues</h2>
                <div className="cmds-docs-color-column">
                    <ColorSwatch
                        id="blue"
                        backgroundColor="#65b9ff"
                        color="rgba(0,0,0,0.8)"
                        size="normal"
                        title="Blue"
                        description="$cmds-g-color-blue"
                    />
                    <ColorSwatch
                        id="blue-100"
                        backgroundColor="#d1e2fc"
                        color="rgba(0,0,0,0.8)"
                        size="normal"
                        title="Blue 100"
                        description="$cmds-g-color-blue-100"
                    />
                    <ColorSwatch
                        id="blue-200"
                        backgroundColor="#b0d2fb"
                        color="rgba(0,0,0,0.8)"
                        size="normal"
                        title="Blue 200"
                        description="$cmds-g-color-blue-200"
                    />
                    <ColorSwatch
                        id="blue-300"
                        backgroundColor="#a2c6fa"
                        color="rgba(0,0,0,0.8)"
                        size="normal"
                        title="Blue 300"
                        description="$cmds-g-color-blue-300"
                    />
                    <ColorSwatch
                        id="blue-400"
                        backgroundColor="#63b1f9"
                        color="rgba(0,0,0,0.8)"
                        size="normal"
                        title="Blue 400"
                        description="$cmds-g-color-blue-400"
                    />
                    <ColorSwatch
                        id="blue-500"
                        backgroundColor="#509cf6"
                        color="rgba(0,0,0,0.8)"
                        size="normal"
                        title="Blue 500"
                        description="$cmds-g-color-blue-500"
                    />
                    <ColorSwatch
                        id="blue-600"
                        backgroundColor="#428cf4"
                        color="rgba(0,0,0,0.8)"
                        size="normal"
                        title="Blue 600"
                        description="$cmds-g-color-blue-600"
                    />
                    <ColorSwatch
                        id="blue-700"
                        backgroundColor="#347df1"
                        color="rgba(0,0,0,0.8)"
                        size="normal"
                        title="Blue 700"
                        description="$cmds-g-color-blue-700"
                    />
                    <ColorSwatch
                        id="blue-800"
                        backgroundColor="#266ef0"
                        color="rgba(255,255,255,0.8)"
                        size="normal"
                        title="Blue 800"
                        description="$cmds-g-color-blue-800"
                    />
                    <ColorSwatch
                        id="blue-900"
                        backgroundColor="#104ce8"
                        color="rgba(255,255,255,0.8)"
                        size="normal"
                        title="Blue 900"
                        description="$cmds-g-color-blue-900"
                    />
                </div>
            </div>

            <div className="cmds-docs-typography cmds-docs-typography--heading-spacing-none">
                <h2>Reds</h2>

                <div className="cmds-docs-color-column">

                <ColorSwatch
                    id="color-red"
                    backgroundColor="#d63838"
                    color="rgba(255,255,255,0.8)"
                    size="normal"
                    title="Red"
                    description="$cmds-g-color-red"
                />

                <ColorSwatch
                    id="red-100"
                    backgroundColor="#f9cbc7"
                    color="rgba(0,0,0,0.8)"
                    size="normal"
                    title="Red 100"
                    description="$cmds-g-color-red-100"
                />
                <ColorSwatch
                    id="red-400"
                    backgroundColor="#f26d5c"
                    color="rgba(255,255,255,0.8)"
                    size="normal"
                    title="Red 400"
                    description="$cmds-g-color-red-400"
                />
                <ColorSwatch
                    id="red-500"
                    backgroundColor="#e85244"
                    color="rgba(255,255,255,0.8)"
                    size="normal"
                    title="Red 500"
                    description="$cmds-g-color-red-500"
                />
                <ColorSwatch
                    id="red-600"
                    backgroundColor="#e24437"
                    color="rgba(255,255,255,0.8)"
                    size="normal"
                    title="Red 600"
                    description="$cmds-g-color-red-600"
                />
                <ColorSwatch
                    id="red-700"
                    backgroundColor="#dd362a"
                    color="rgba(255,255,255,0.8)"
                    size="normal"
                    title="Red 700"
                    description="$cmds-g-color-red-700"
                />
                <ColorSwatch
                    id="red-800"
                    backgroundColor="#d8281e"
                    color="rgba(255,255,255,0.8)"
                    size="normal"
                    title="Red 800"
                    description="$cmds-g-color-red-800"
                />
                </div>

                <h2>Oranges</h2>

                <div className="cmds-docs-color-column">
                <ColorSwatch
                    id="orange-400"
                    backgroundColor="#fb911b"
                    color="rgba(0,0,0,0.8)"
                    size="normal"
                    title="Orange 400"
                    description="$cmds-g-color-orange-400"
                />

                </div>
            </div>
            </div>

            <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', gridGap: '0.5rem', borderTop: '1px solid var(--cmds-docs-color-border-other)', paddingTop: '48px'}}>

            <div className="cmds-docs-typography cmds-docs-typography--heading-spacing-none">

                <h2>Teal</h2>
                    <div className="cmds-docs-color-column">
                        <ColorSwatch
                            id="teal"
                            backgroundColor="#51cfdb"
                            color="rgba(0, 0, 0,0.8)"
                            size="normal"
                            title="Teal"
                            description="$cmds-g-color-teal"
                        />

                        <ColorSwatch
                            id="teal-light"
                            backgroundColor="#beedf2"
                            color="rgba(0, 0, 0,0.8)"
                            size="normal"
                            title="Teal light"
                            description="$cmds-g-color-teal-light"
                        />

                        <ColorSwatch
                            id="teal-lighter"
                            backgroundColor="#e9f9fb"
                            color="rgba(0, 0, 0,0.8)"
                            size="normal"
                            title="Teal lighter"
                            description="$cmds-g-color-teal-lighter"
                        />
                    </div>
                    
                </div>


                <div className="cmds-docs-typography cmds-docs-typography--heading-spacing-none">
                <h2>Aquamarine</h2>
                    <div className="cmds-docs-color-column">
                        <ColorSwatch
                            id="aquamarine"
                            backgroundColor="#3cd7ab"
                            color="rgba(0, 0, 0,0.8)"
                            size="normal"
                            title="Aquamarine"
                            description="$cmds-g-color-aquamarine"
                        />

                        <ColorSwatch
                            id="aquamarine-light"
                            backgroundColor="#b6f0df"
                            color="rgba(0, 0, 0,0.8)"
                            size="normal"
                            title="Aquamarine light"
                            description="$cmds-g-color-aquamarine-light"
                        />

                        <ColorSwatch
                            id="aquamarine-lighter"
                            backgroundColor="#e7faf4"
                            color="rgba(0, 0, 0,0.8)"
                            size="normal"
                            title="Aquamarine lighter"
                            description="$cmds-g-color-aquamarine-lighter"
                        />
                    </div>
                </div>

                <div className="cmds-docs-typography cmds-docs-typography--heading-spacing-none">
                    <h2>Periwinkle</h2>
                    <div className="cmds-docs-color-column">
                        <ColorSwatch
                            id="periwinkle"
                            backgroundColor="#5675dc"
                            color="rgba(0, 0, 0,0.8)"
                            size="normal"
                            title="Periwinkle"
                            description="$cmds-g-color-periwinkle"
                        />

                        <ColorSwatch
                            id="periwinkle-light"
                            backgroundColor="#C0CBF2"
                            color="rgba(0, 0, 0,0.8)"
                            size="normal"
                            title="Periwinkle light"
                            description="$cmds-g-color-periwinkle-light"
                        />

                        <ColorSwatch
                            id="periwinkle-lighter"
                            backgroundColor="#eaeefb"
                            color="rgba(0, 0, 0,0.8)"
                            size="normal"
                            title="Periwinkle lighter"
                            description="$cmds-g-color-periwinkle-lighter"
                        />
                    </div>
                </div>

                <div className="cmds-docs-typography cmds-docs-typography--heading-spacing-none">
                    <h2>Purple</h2>
                    <div className="cmds-docs-color-column">
                        <ColorSwatch
                            id="purple"
                            backgroundColor="#7856ff"
                            color="rgba(0, 0, 0,0.8)"
                            size="normal"
                            title="Purple"
                            description="$cmds-g-color-purple"
                        />

                        <ColorSwatch
                            id="purple-light"
                            backgroundColor="#ccc0ff"
                            color="rgba(0, 0, 0,0.8)"
                            size="normal"
                            title="Purple light"
                            description="$cmds-g-color-purple-light"
                        />

                        <ColorSwatch
                            id="purple-lighter"
                            backgroundColor="#eeeaff"
                            color="rgba(0, 0, 0,0.8)"
                            size="normal"
                            title="Purple lighter"
                            description="$cmds-g-color-purple-lighter"
                        />
                    </div>
                </div>

                <div className="cmds-docs-typography cmds-docs-typography--heading-spacing-none">
                    <h2>Yellow</h2>
                    <div className="cmds-docs-color-column">
                        <ColorSwatch
                            id="yellow"
                            backgroundColor="#dcbd56"
                            color="rgba(0, 0, 0,0.8)"
                            size="normal"
                            title="Yellow"
                            description="$cmds-g-color-yellow"
                        />

                        <ColorSwatch
                            id="yellow-light"
                            backgroundColor="#f2e6c0"
                            color="rgba(0, 0, 0,0.8)"
                            size="normal"
                            title="Yellow light"
                            description="$cmds-g-color-yellow-light"
                        />

                        <ColorSwatch
                            id="yellow-lighter"
                            backgroundColor="#fbf7ea"
                            color="rgba(0, 0, 0,0.8)"
                            size="normal"
                            title="Yellow lighter"
                            description="$cmds-g-color-yellow-lighter"
                        />
                    </div>
                </div>

                <div className="cmds-docs-typography cmds-docs-typography--heading-spacing-none">
                    <h2>Tangerine</h2>
                    <div className="cmds-docs-color-column">
                        <ColorSwatch
                            id="tangerine"
                            backgroundColor="#dc7e56"
                            color="rgba(0, 0, 0,0.8)"
                            size="normal"
                            title="Tangerine"
                            description="$cmds-g-color-tangerine"
                        />

                        <ColorSwatch
                            id="tangerine-light"
                            backgroundColor="#f2cfc0"
                            color="rgba(0, 0, 0,0.8)"
                            size="normal"
                            title="Tangerine light"
                            description="$cmds-g-color-tangerine-light"
                        />

                        <ColorSwatch
                            id="tangerine-lighter"
                            backgroundColor="#fbefea"
                            color="rgba(0, 0, 0,0.8)"
                            size="normal"
                            title="Tangerine lighter"
                            description="$cmds-g-color-tangerine-lighter"
                        />
                    </div>
                </div>

            </div>
        </div>
    );
};

export {Color};

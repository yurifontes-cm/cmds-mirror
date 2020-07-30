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

const copyCode = (event: React.FormEvent<HTMLButtonElement>) => {
    const {currentTarget} = event;

    const targetText = currentTarget.textContent;

    copy(targetText as string);
};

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

            <div style={{paddingBottom: '20px', paddingTop: '40px'}}>
                <h2 className="cmds-docs-heading-size-large">Typography</h2>

                <div
                    style={{
                        display: 'grid',
                        gridTemplateColumns: '11rem 11rem 11rem 20rem',
                        gridGap: '1rem',
                        padding: '0.5rem 0 1.5rem',
                    }}>
                    <ColorSwatch
                        id="primary-text"
                        backgroundColor="#434d5d"
                        color="#fff"
                        size="large"
                        description="Default text color used everywhere in our application"
                    />

                    <ColorSwatch
                        id="text-primary-alternate"
                        backgroundColor="#717a8a"
                        color="#fff"
                        size="large"
                        description="Alternative text color, darker"
                    />

                    <ColorSwatch
                        id="text-medium-alternate"
                        backgroundColor="#8e9aad"
                        color="#fff"
                        size="large"
                        description="Alternative text color, medium"
                    />

                    <div style={{display: 'grid', gridTemplateColumns: '5rem', gridGap: '1rem', paddingLeft: '1rem'}}>
                        <ColorSwatch
                            id="text-light-alternate"
                            backgroundColor="#a5afbe"
                            color="#000"
                            size="normal"
                            description="Alternative text color, light"
                        />

                        <ColorSwatch
                            id="text-inactive"
                            backgroundColor="#bcc3ce"
                            color="#000"
                            size="normal"
                            description="Inactive text color"
                        />

                        {/* <ColorSwatch id="text-label" backgroundColor="#5d5d65" color="#fff" size="normal" description="Form label color" /> */}
                    </div>
                </div>
            </div>

            <div>
                <h2 className="cmds-docs-heading-size-large">Links</h2>
                <div>
                    <div
                        style={{
                            display: 'grid',
                            gridTemplateColumns: '5rem 5rem 5rem 5rem 5rem 5rem',
                            gridGap: '1rem',
                            padding: '0.5rem 0 1.5rem',
                        }}>
                        <ColorSwatch
                            id="status-success"
                            backgroundColor="#428cf4"
                            color="rgba(255,255,255,0.9)"
                            size="normal"
                            description="Primary link style"
                        />

                        <ColorSwatch
                            id="status-error"
                            backgroundColor="#717a8a"
                            color="rgba(255,255,255,0.8)"
                            size="normal"
                            description="Secondary link style"
                        />
                        <ColorSwatch
                            id="status-info"
                            backgroundColor="#dd362a"
                            color="rgba(255,255,255,0.8)"
                            size="normal"
                            description="Destructive link style"
                        />
                    </div>
                </div>
            </div>

            <div>
                <h2 className="cmds-docs-heading-size-large">Stateful interactions</h2>
                <div>
                    <div
                        style={{
                            display: 'grid',
                            gridTemplateColumns: '5rem 5rem 5rem 5rem 5rem 5rem',
                            gridGap: '1rem',
                            padding: '1rem 0',
                        }}>
                        <ColorSwatch
                            id="stateful-focus-red"
                            backgroundColor="#dd362a"
                            color="rgba(255,255,255,0.8)"
                            size="normal"
                            description="Focus error"
                        />
                        <ColorSwatch
                            id="stateful-focus-blue"
                            backgroundColor="#509cf6"
                            color="rgba(255,255,255,0.9)"
                            size="normal"
                            description="Focus blue"
                        />
                        <ColorSwatch
                            id="stateful-selected-blue"
                            backgroundColor="#a2c6fa"
                            color="rgba(0,0,0,0.8)"
                            size="normal"
                            description="Selected and active"
                        />
                        <ColorSwatch
                            id="stateful-selected-light"
                            backgroundColor="#d1e2fc"
                            color="rgba(0,0,0,0.8)"
                            size="normal"
                            description="Selected"
                        />
                    </div>
                </div>
            </div>

            <div>
                <h2 className="cmds-docs-heading-size-large">Statuses</h2>
                <div>
                    <div
                        style={{
                            display: 'grid',
                            gridTemplateColumns: '5rem 5rem 5rem 5rem 5rem 5rem',
                            gridGap: '1rem',
                            padding: '1rem 0',
                        }}>
                        <ColorSwatch
                            id="status-success"
                            backgroundColor="#61962b"
                            color="rgba(255,255,255,0.9)"
                            size="normal"
                            description="Success"
                        />
                        <ColorSwatch
                            id="status-info"
                            backgroundColor="#104ce8"
                            color="rgba(255,255,255,0.8)"
                            size="normal"
                            description="Info"
                        />
                        <ColorSwatch
                            id="status-error"
                            backgroundColor="#e24437"
                            color="rgba(0,0,0,0.8)"
                            size="normal"
                            description="Error"
                        />
                        <ColorSwatch
                            id="status-warning"
                            backgroundColor="#fb911b"
                            color="rgba(0,0,0,0.8)"
                            size="normal"
                            description="Caution"
                        />
                    </div>
                </div>
            </div>

            <div>
                <h2 className="cmds-docs-heading-size-large">Borders</h2>
                <div
                    style={{
                        display: 'grid',
                        gridTemplateColumns: '5rem 5rem 5rem 5rem 5rem 5rem',
                        gridGap: '1rem',
                        padding: '1rem 0',
                    }}>
                    <ColorSwatch
                        id="border-primary"
                        backgroundColor="#d2d7df"
                        color="rgba(0,0,0,0.8)"
                        size="normal"
                        description="Primary border"
                    />
                    <ColorSwatch
                        id="border-secondary"
                        backgroundColor="#c7cdd6"
                        color="rgba(0,0,0,0.8)"
                        size="normal"
                        description="Border dark"
                    />
                    <ColorSwatch
                        id="border-tertiary"
                        backgroundColor="#e9ebef"
                        color="rgba(0,0,0,0.8)"
                        size="normal"
                        description="Border lighter"
                    />
                </div>
            </div>

            <div>
                <h2 className="cmds-docs-heading-size-large">Backgrounds</h2>
                <div
                    style={{
                        display: 'grid',
                        gridTemplateColumns: '5rem 5rem 5rem 5rem 5rem 5rem',
                        gridGap: '1rem',
                        padding: '1rem 0',
                    }}>
                    <ColorSwatch
                        id="background-dark"
                        backgroundColor="#434d5d"
                        color="rgba(255,255,255,0.8)"
                        size="normal"
                        description="Background grey dark"
                    />
                    <ColorSwatch
                        id="background-medium"
                        backgroundColor="#e9ebef"
                        color="rgba(0,0,0,0.8)"
                        size="normal"
                        description="Background grey medium"
                    />
                    <ColorSwatch
                        id="background-light"
                        backgroundColor="#f5f6f8"
                        color="rgba(0,0,0,0.8)"
                        size="normal"
                        description="Background grey light"
                    />

                    <ColorSwatch
                        id="background-primary-green"
                        backgroundColor="#61962b"
                        color="rgba(255,255,255,0.8)"
                        size="normal"
                        description="Background green dark"
                    />
                    <ColorSwatch
                        id="background-secondary-green"
                        backgroundColor="#81b245"
                        color="rgba(0,0,0,0.8)"
                        size="normal"
                        description="Background green light"
                    />
                    {/* <ColorSwatch id="background-secondary-green" backgroundColor="#81b245" color="rgba(0,0,0,0.8)" size="normal" description="Background green 3" /> */}
                </div>
            </div>
        </div>
    );
};

export {Color};

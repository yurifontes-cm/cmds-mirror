import React, {useEffect} from 'react';
import './Color.css';
import {PageHeading} from '../../../components/PageHeading';
import {ColorSwatch} from './ColorSwatch';
import {ColorLayout} from './ColorLayout';
import {ColorGroup} from './ColorGroup';

const typographyColours = [
    {
        id: 'primary-text',
        color: '#434d5d',
        textColor: 'rgba(255, 255, 255, 0.8)',
        description: 'Default text color used everywhere in our application',
        title: 'Primary text grey',
    },
    {
        id: 'text-primary-alternate',
        color: '#717a8a',
        textColor: 'rgba(255, 255, 255, 0.8)',
        description: 'Alternative text color, darker',
        title: 'Secondary text grey',
    },

    {
        id: 'text-medium-alternate',
        color: '#8e9aad',
        description: 'Alternative text color, medium',
        title: 'Tertiary text grey medium',
    },
    {
        id: 'text-light-alternate',
        color: '#a5afbe',
        title: 'Secondary text grey light',
        description: 'Alternative text color, light',
    },
    {
        id: 'text-inactive',
        color: '#bcc3ce',
        description: 'Inactive text color',
        title: 'Inactive text',

    },
];

const feedbackColours = [
    {
        id: 'stateful-focus-blue',
        color: '#509cf6',
        title:'Focus',
        description: 'Focus blue',
    },
    {
        id: 'stateful-selected-blue',
        color: '#a2c6fa',
        title:'Focus selected and active',
        description: 'Selected and active',
    },
    {
        id: 'stateful-selected-light',
        color:'#d1e2fc',
        title:'Focus selected light',
        description: 'Selected',
    },
    {
        id:'stateful-highlight',
        color:'#f0f4fa',
        title: 'Focus highlight',
        description:'Highlight',
    },
    {
        id:'stateful-focus-red',
        color:'#dd362a',
        title:'Focus error',
        description:'Focus error',
    },
];

const linksColours = [
    {
        id:'primary-link',
        color:'#428cf4',
        description:'Primary link style',
        title:'Primary',
    },
    {
        id:'secondary-link',
        color:'#717a8a',
        description:'Secondary link style',
        title:'Secondary',
    },
    {
        id:'destructive-link',
        color:'#dd362a',
        title:'Destructive',
        description:'Destructive link style',
    },
]

const backgroundColours = [
    {
        id:'main-bg-color',
        color:'#fff',
        description:'Background white color',
        title:'Background white',
        borderStyle: '1px solid #ddd',
    },
    {
        id:'background-dark',
        color:'#434d5d',
        textColor: 'rgba(255, 255, 255, 0.8)',
        title:'Background grey dark',
        description:'Background grey dark',
    },
    {
        id:'background-medium',
        color:'#e9ebef',
        title:'Background grey medium',
        description:'Background grey medium',
    },
    {
        id:'background-light',
        color:'#f5f6f8',
        title:'Background grey light',
        description:'Background grey light',
    },
    {
        id:'background-primary-green',
        color:'#61962b',
        textColor: 'rgba(255, 255, 255, 0.8)',
        title:'Background green dark',
        description:'Background green dark',
    },
    {
        id:'background-secondary-green',
        color:'#81b245',
        title:'Background green light',
        description:'Background green light',
    },
];

const borderColours = [
    {
        id:'border-primary',
        color:'#d2d7df',
        title:'Primary border grey',
        description:'Primary border',
    },
    {
        id:'border-tertiary',
        color:'#e9ebef',
        title:'Primary border grey light',
        description:'Border lighter',
    },
    {
        id:'border-secondary',
        color:'#c7cdd6',
        title:'Secondary border grey',
        description:'Border dark',
    },
];

const statusColours = [
    {
        id:'status-success',
        color:'#61962b',
        title:'Success green',
        description:'Success',
    },
    {
        id:'status-info',
        color:'#104ce8',
        title:'Info blue',
        description:'Info',
    },
    {
        id:'status-error',
        color:'#e24437',
        title:'Error red',
        description:'Error',
    },
    {
        id:'status-warning',
        color:'#fb911b',
        title:'Caution orange',
        description:'Caution',
    },
];

const dataVizColours = [
    {
        id:'comparison-1',
        color:'#cae1fc',
        title:'Comparison 1 blue',
        description:'Similar data comparison point 1',
    },
    {
        id:'comparison-2',
        color:'#96c4fa',
        title:'Comparison 2 blue',
        description:'Similar data comparison point 2',
    },
    {
        id:'comparison-3',
        color:'#509cf6',
        title:'Comparison 3 blue',
        description:'Similar data comparison point 3',
    },
    {
        id:'comparison-4',
        color:'#347df1',
        title:'Comparison 4 blue',
        description:'Similar data comparison point 4',
    },
    {
        id:'comparison-5',
        color:'#104ce8',
        title:'Comparison 5 blue',
        description:'Similar data comparison point 5',
    },

    {
        id:'positive-bg',
        color:'#bae8cf',
        title:'Positive change background',
        description:'Positive change',
    },

    {
        id:'positive-text',
        color:'#016a19',
        title:'Positive change text',
        description:'Positive change text colour',
    },

    {
        id:'negative-bg',
        color:'#f9cbc7',
        title:'Negative change background',
        description:'Negative change background color',
    },

    {
        id:'negative-text',
        color:'#ad0201',
        title:'Negative change text',
        description:'Negative change text color',
    },

    {
        id:'neutral-bg',
        color:'#e9ebef',
        title:'Neutral change',
        description:'Neutral',
    },
];

const codeColours = [
    {
        id:'syntax-bg-color',
        color:'#fff',
        title:'Code background color white',
        description:'Syntax background color',
        borderStyle: '1px solid #ddd',
    },
    {
        id:'syntax-text-color',
        color:'#393A34',
        title:'Code text color grey',
        description:'Default text color',
    },
    {
        id:'syntax-comment-color',
        color:'#008000',
        title:'Code comment text color green',
        description:'Comment color',
    },

    {
        id:'syntax-markup-component-color',
        color:'#2B91AF',
        title:'Code markup text color turquoise',
        description:'Markup component color',
    },
    {
        id:'syntax-attribute-color',
        color:'#5675dc',
        title:'Code attribute text color periwinkle',
        description:'Attribute name color',
    },
    {
        id:'syntax-css-color',
        color:'#dc7e56',
        title:'Code CSS text color rust',
        description:'CSS Color',
    },
    {
        id:'syntax-css-attribute-color',
        color:'#8a8b93',
        title:'Code CSS attribute name text color grey medium',
        description:'CSS Attribute name color',
    },
];


const greyColours = [
    {
        id:'dark-grey',
        color:'#5d5d65',
        title:'Dark grey',
        description:'$cmds-g-color-dark-grey',
    },
    {
        id:'grey',
        color:'#8a8b93',
        title:'Grey',
        description:'$cmds-g-color-grey',
    },
    {
        id:'medium-grey',
        color:'#bebec2',
        title:'Medium grey',
        description:'$cmds-g-color-medium-grey',
    },
    {
        id:'light-grey',
        color:'#ececed',
        title:'Light grey',
        description:'$cmds-g-color-light-grey',
    },
    {
        id:'grey-100',
        color:'#f5f6f8',
        title:'Grey 100',
        description:'$cmds-g-color-grey-100',
    },
    {
        id:'grey-200',
        color:'#e9ebef',
        title:'Grey 200',
        description:'$cmds-g-color-grey-200',
    },
    {
        id:'grey-300',
        color:'#d2d7df',
        title:'Grey 300',
        description:'$cmds-g-color-grey-300',
    },
    {
        id:'grey-400',
        color:'#c7cdd6',
        title:'Grey 400',
        description:'$cmds-g-color-grey-400',
    },
    {
        id:'grey-500',
        color:'#bcc3ce',
        title:'Grey 500',
        description:'$cmds-g-color-grey-500',
    },
    {
        id:'grey-600',
        color:'#a5afbe',
        title:'Grey 600',
        description:'$cmds-g-color-grey-600',
    },
    {
        id:'grey-700',
        color:'#8e9aad',
        title:'Grey 700',
        description:'$cmds-g-color-grey-700',
    },
    {
        id:'grey-800',
        color:'#717a8a',
        title:'Grey 800',
        description:'$cmds-g-color-grey-800',
    },
    {
        id:'grey-900',
        color:'#434d5d',
        title:'Grey 900',
        description:'$cmds-g-color-grey-900',
    },
];

const greenColours = [
    {
        id:'g-color-green',
        color:'#a6dc56',
        size:'normal',
        title:'Green',
        description:'$cmds-g-color-green',
    },
    {
        id:'green-300',
        color:'#76d1a1',
        size:'normal',
        title:'Green 300',
        description:'$cmds-g-color-green-300',
    },
    {
        id:'green-400',
        color:'#23c576',
        size:'normal',
        title:'Green 400',
        description:'$cmds-g-color-green-400',
    },
    {
        id:'green-500',
        color:'#1bb362',
        size:'normal',
        title:'Green 500',
        description:'$cmds-g-color-green-500',
    },
    {
        id:'green-600',
        color:'#14a553',
        size:'normal',
        title:'Green 600',
        description:'$cmds-g-color-green-600',
    },
    {
        id:'green-700',
        color:'#0e9843',
        size:'normal',
        title:'Green 700',
        description:'$cmds-g-color-green-700',
    },
    {
        id:'green-900',
        color:'#016a19',
        size:'normal',
        title:'Green 900',
        description:'$cmds-g-color-green-900',
    },
    {
        id:'legacy-green-400',
        color:'#97c456',
        size:'normal',
        title:'Legacy green 400',
        description:'$cmds-g-legacy-color-green-400',
    },
    {
        id:'legacy-green-500',
        color:'#81b245',
        size:'normal',
        title:'Legacy green 500',
        description:'$cmds-g-legacy-color-green-500',
    },
    {
        id:'legacy-green-600',
        color:'#70a438',
        size:'normal',
        title:'Legacy green 600',
        description:'$cmds-g-legacy-color-green-600',
    },
    {
        id:'legacy-green-700',
        color:'#61962b',
        size:'normal',
        title:'Legacy green 700',
        description:'$cmds-g-legacy-color-green-700',
    },
    {
        id:'legacy-green-800',
        color:'#518a1f',
        size:'normal',
        title:'Legacy green 800',
        description:'$cmds-g-legacy-color-green-800',
    },
    {
        id:'legacy-green-900',
        color:'#30690b',
        size:'normal',
        title:'Legacy green 900',
        description:'$cmds-g-legacy-color-green-900',
    },
];

const blueColours = [
    {
        id:'blue',
        color:'#65b9ff',
        title:'Blue',
        description:'$cmds-g-color-blue',
    },
    {
        id:'blue-100',
        color:'#d1e2fc',
        title:'Blue 100',
        description:'$cmds-g-color-blue-100',
    },
    {
        id:'blue-200',
        color:'#b0d2fb',
        title:'Blue 200',
        description:'$cmds-g-color-blue-200',
    },
    {
        id:'blue-300',
        color:'#a2c6fa',
        title:'Blue 300',
        description:'$cmds-g-color-blue-300',
    },
    {
        id:'blue-400',
        color:'#63b1f9',
        title:'Blue 400',
        description:'$cmds-g-color-blue-400',
    },
    {
        id:'blue-500',
        color:'#509cf6',
        title:'Blue 500',
        description:'$cmds-g-color-blue-500',
    },
    {
        id:'blue-600',
        color:'#428cf4',
        title:'Blue 600',
        description:'$cmds-g-color-blue-600',
    },
    {
        id:'blue-700',
        color:'#347df1',
        title:'Blue 700',
        description:'$cmds-g-color-blue-700',
    },
    {
        id:'blue-800',
        color:'#266ef0',
        title:'Blue 800',
        description:'$cmds-g-color-blue-800',
    },
    {
        id:'blue-900',
        color:'#104ce8',
        title:'Blue 900',
        description:'$cmds-g-color-blue-900',
    },
]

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

            <ColorLayout gridTemplateColumns="1fr 1fr 1fr">
                <ColorGroup title="Typography" colors={typographyColours} />
                <ColorGroup title="Feedback" colors={feedbackColours} />
                <ColorGroup title="Links" colors={linksColours} />
            </ColorLayout>

            <ColorLayout gridTemplateColumns="1fr 1fr 1fr" marginTop="0px">
                <ColorGroup title="Backgrounds" colors={backgroundColours} />
                <ColorGroup title="Borders" colors={borderColours} />
            </ColorLayout>

            <ColorLayout gridTemplateColumns="1fr 1fr 1fr" marginTop="0px">
                <ColorGroup title="Statuses" colors={statusColours} />
                <ColorGroup title="Data visualization" colors={dataVizColours} />
                <ColorGroup title="Code syntax" colors={codeColours} />
            </ColorLayout>


            <ColorLayout gridTemplateColumns="1fr 1fr 1fr 1fr" marginTop="0px">
                <ColorGroup title="Greys" colors={greyColours} />
                <ColorGroup title="Greens" colors={greenColours} />
                <ColorGroup title="Blues" colors={blueColours} />
                <ColorGroup title="Reds" colors={[]} />
                <ColorGroup title="Oranges" colors={[]} />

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
            </ColorLayout>

            <ColorLayout gridTemplateColumns="1fr 1fr 1fr 1fr" marginTop="0px">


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

            </ColorLayout>
        </div>
    );
};

export {Color};

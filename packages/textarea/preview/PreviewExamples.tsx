import React, {useState, useEffect} from 'react';
import {Textarea} from '../src';
import {Banner} from '@cmds/banner';
import {Spacing} from '@cmds/spacing';

const defaultTextarea = () => {
    const value = `Bacon ipsum dolor amet leberkas landjaeger pastrami chuck pork tri-tip.

    Pork chicken boudin, pancetta swine pastrami doner pork belly salami ground round flank. Filet mignon bresaola brisket, cow drumstick strip steak jerky.`;

    const [textareaValue, setTextareaValue] = useState(value);

    return (
        <React.Fragment>
            <Spacing between="large">
                <Banner>
                    <p>This Textarea has some pre-filled text using <code>value</code> and supplies an <code>onChange</code> event that allows the contents to be updated.</p>
                </Banner>
                <Textarea
                    id="textarea-standard"
                    label="Eat food"
                    onChange={(event) => {
                        const {currentTarget} = event;
                        const {value} = currentTarget;

                        setTextareaValue(value);
                        console.log('value', value)
                    }}
                    value={textareaValue}
                />
            </Spacing>
        </React.Fragment>
    )
};

const automaticFocus = () => <Textarea autoFocus={true} id="textarea-focussed" label="The Textarea should be automatically focused on load." />;

const placeholder = () => (
    <Textarea id="textarea-placeholder" label="Eat food" placeholder="Tofu, eggs, cheese, omelette!" />
);

const description = () => (
    <Textarea
        description={
            <React.Fragment>
                Some of the <a href="https://cmds.campmon.com">foods you like to eat</a> should be written in this box.
            </React.Fragment>
        }
        id="textarea-description"
        label="Eat food" />
);

const hiddenLabel = () => (
    <Textarea hideLabel={true} id="textarea-hidden-label" label="Eat food" />
);

const requiredPropStar = () => (
    <Textarea id="textarea-star" label="Eat food" required={true} />
);

const errorMessage = () => (
    <Textarea
        errorMessage="Oh no, you need to add more content"
        id="textarea-error-message"
        isInvalid={true}
        label="Eat food" />
);

const disabledState = () => (
    <Textarea disabled={true} id="textarea-disabled" label="Eat food" value="You cannot click in here"/>
);


const controls = [
    {
        name: 'Height',
        id: 'height',
        type: 'union',
        values: [
            {
                name: 'Default',
                id: 'default',
            },
            {
                name: 'Small',
                id: 'small',
            },
            {
                name: 'Medium',
                id: 'medium',
            },
            {
                name: 'Large',
                id: 'large',
            },
        ],
    },
    {
        name: 'Attributes',
        id: 'attributes',
        type: 'options',
        values: [
            {
                name: 'Required',
                id: 'required',
            },
            {
                name: 'Label',
                id: 'hasLabel',
            },
            {
                name: 'Placeholder',
                id: 'hasPlaceholder',
            },
            {
                name: 'Description',
                id: 'hasDescription',
            },
            {
                name: 'Error state',
                id: 'isInvalid',
            },
            {
                name: 'Disabled',
                id: 'disabled',
            },
            {
                name: 'Counter',
                id: 'isCounterVisible',
            },
        ],
    },
];

const controlSetup = {
    controls,
    defaultState: {
        height: 'default',
        hasLabel: true,
        required: false,
        isInvalid: false,
        hasPlaceholder: true,
        hasDescription: true,
    }
}

const InteractiveExample = ({controlState: exampleState}) => {

    const [textValue, setTextValue] = useState('');

    return (
        <div style={{width: '100%'}}>
            <Textarea
                onChange={(event) => {
                    setTextValue(event.currentTarget.value);
                }}
                value={textValue}
                id="textarea-example"
                label="Favourite CMDS component and why"
                {...{
                    required: exampleState.required,
                    hideLabel: !exampleState.hasLabel,
                    placeholder: exampleState.hasPlaceholder && 'The Button! It’s easy to use',
                    description:
                        exampleState.hasDescription && 'This can give us ideas on how to improve',
                    errorMessage: exampleState.isInvalid && 'Sorry, you need a better description',
                    disabled: exampleState.disabled,
                    isInvalid: exampleState.isInvalid,
                    isCounterVisible: exampleState.isCounterVisible,
                    maxLength: exampleState.isCounterVisible && 500,
                    height: exampleState.height,
                }}
            />
        </div>
    )
}

const examples = [
    {
        name: 'Interactive',
        component: InteractiveExample,
        category: 'Interactive',
        controlSetup,
    },
    {
        name: 'Default',
        category: 'Default',
        component: defaultTextarea,
    },
    {
        name: 'Automatically focused',
        category: 'Default',
        component: automaticFocus,
    },
    {
        name: 'With placeholder',
        category: 'Default',
        component: placeholder,
    },
    {
        name: 'With description',
        category: 'Default',
        component: description,
    },
    {
        name: 'With hidden label',
        category: 'Default',
        component: hiddenLabel,
    },
    {
        name: 'With required prop and required star',
        category: 'Default',
        component: requiredPropStar,
    },
    {
        name: 'With error message',
        category: 'Default',
        component: errorMessage,
    },
    {
        name: 'Disabled state',
        category: 'Default',
        component: disabledState,
    },
    {
        name: 'Default',
        category: 'Heights',
        component: () => (
            <Textarea
                id="textarea-standard"
                label="Eat food"
                maxLength={500}
                onChange={() => {}}
                value={`Bacon ipsum dolor amet leberkas landjaeger pastrami chuck pork tri-tip.

Pork chicken boudin, pancetta swine pastrami doner pork belly salami ground round flank. Filet mignon bresaola brisket, cow drumstick strip steak jerky.`}
            />
        ),
    },
    {
        name: 'Small',
        category: 'Heights',
        component: () => (
            <Textarea
                height="small"
                id="textarea-standard"
                label="Eat food"
                maxLength={500}
                onChange={() => {}}
                value={`Bacon ipsum dolor amet leberkas landjaeger pastrami chuck pork tri-tip.

Pork chicken boudin, pancetta swine pastrami doner pork belly salami ground round flank. Filet mignon bresaola brisket, cow drumstick strip steak jerky.`}
            />
        ),
    },
    {
        name: 'Medium',
        category: 'Heights',
        component: () => (
            <Textarea
                height="medium"
                id="textarea-standard"
                label="Eat food"
                maxLength={500}
                onChange={() => {}}
                value={`Bacon ipsum dolor amet leberkas landjaeger pastrami chuck pork tri-tip.

Pork chicken boudin, pancetta swine pastrami doner pork belly salami ground round flank. Filet mignon bresaola brisket, cow drumstick strip steak jerky.`}
            />
        ),
    },
    {
        name: 'Large',
        category: 'Heights',
        component: () => (
            <Textarea
                height="large"
                id="textarea-standard"
                label="Eat food"
                maxLength={500}
                onChange={() => {}}
                value={`Bacon ipsum dolor amet leberkas landjaeger pastrami chuck pork tri-tip.

Pork chicken boudin, pancetta swine pastrami doner pork belly salami ground round flank. Filet mignon bresaola brisket, cow drumstick strip steak jerky.`}
            />
        ),
    },
    {
        name: 'Default',
        category: 'With counter',
        component: () => (
            <Textarea
                id="textarea-standard"
                label="Eat food"
                isCounterVisible={true}
                maxLength={500}
                onChange={() => {}}
                value={`Bacon ipsum dolor amet leberkas landjaeger pastrami chuck pork tri-tip.

Pork chicken boudin, pancetta swine pastrami doner pork belly salami ground round flank. Filet mignon bresaola brisket, cow drumstick strip steak jerky.`}
            />
        ),
    },
    {
        name: 'With description',
        category: 'With counter',
        component: () => (
            <Textarea
                description="Some of the foods you like to eat should be written in this box."
                id="textarea-description"
                label="Eat food"
                isCounterVisible={true}
                maxLength={100}
                onChange={() => {}}
                value={`Bacon !% 23 ipsum dolor amet leberkas landjaeger pastrami chuck pork tri-tip. Pork chicken boudin,
                pancetta swine pastrami doner pork belly salami ground round flank. Filet mignon bresaola brisket, cow
                drumstick strip steak jerky.`}
            />
        ),
    },
    {
        name: 'With error message',
        category: 'With counter',
        component: () => (
            <Textarea
                errorMessage="Oh no, you need to add more content"
                id="textarea-error-message"
                isCounterVisible={true}
                isInvalid={true}
                label="Eat food"
                maxLength={500}
                onChange={() => {}}
                value={`Bacon ipsum dolor amet leberkas landjaeger pastrami chuck pork tri-tip. Pork chicken boudin, pancetta
                swine pastrami doner pork belly salami ground round flank. Filet mignon bresaola brisket, cow drumstick
                strip steak jerky.`}
            />
        ),
    },
    {
        name: 'Access DOM of Textarea',
        category: 'ref',
        component: () => {
            const textareaRef = React.createRef();

            useEffect(() => {
                if (!textareaRef.current) return;

                console.log('ref', textareaRef);
            });

            return <div><Textarea ref={textareaRef} id="standard" label="Check console log for the ref" />
            <button onClick={() => {
                textareaRef.current.focus();
            }}>Focus the textarea</button></div>;
        },
    },

];

export {examples};

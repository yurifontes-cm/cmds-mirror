import React from 'react';
import {InteractiveExample} from '../Content/InteractiveExample';
import {Textarea} from '@cmds/textarea';

interface ComponentProps {
    [key: string]: any;
}

const TextareaExamplePreview = ({componentProps}: ComponentProps) => {
    const {
        description,
        hasPlaceholder,
        hasLabel,
        hasDescription,
        placeholder,
        required
    } = componentProps;

    return (
        <Textarea {...componentProps}
            hideLabel={!hasLabel}
            placeholder={hasPlaceholder && placeholder}
            description={hasDescription && description}
            showRequiredStar={required && true}
        />
    );
}

const TextareaExamples = () => (
    <React.Fragment>
        <InteractiveExample
            id="input"
            defaultProps={
                {
                    description: 'This can give us ideas on how to improve',
                    errorMessage: 'Sorry, you need a better description',
                    label: 'Favourite CMDS component and why',
                    placeholder: 'The Button! It’s easy to use',
                    hasLabel: true,
                    hasPlaceholder: true,
                    hasDescription: true,
                    required: false,
                    isInvalid: false,
                    disabled: false,
                }
            }
            attributesData={
                {
                    'Attributes': [
                        {
                            type: 'boolean',
                            propName: 'required',
                            value: false,
                            displayName: 'Required',
                        },
                        {
                            type: 'boolean',
                            propName: 'hasLabel',
                            value: true,
                            displayName: 'Label',
                        },
                        {
                            type: 'boolean',
                            propName: 'hasPlaceholder',
                            value: true,
                            displayName: 'Placeholder',
                        },
                        {
                            type: 'boolean',
                            propName: 'hasDescription',
                            value: true,
                            displayName: 'Description',
                        },
                        {
                            type: 'boolean',
                            propName: 'isInvalid',
                            value: false,
                            displayName: 'Error state',
                        },
                        {
                            type: 'boolean',
                            propName: 'disabled',
                            value: false,
                            displayName: 'Disabled',
                        },
                    ],
                }
            }
            component={(componentProps) => <TextareaExamplePreview {...componentProps} />}
            code={
`<Textarea
    description="This can give us ideas on how to improve"
    id="textarea-description"
    label="Favourite CMDS component and why"
    placeholder="The Button! It’s easy to use"
/>

// Autofocus (should only be applied on one element per page)
<Textarea
    isFocused={true}
    id="textarea-description-focus"
    label="Favourite CMDS component and why"
/>

// Pre-filled
<Textarea
    isFocused={true}
    id="textarea-description-focus"
    label="Favourite CMDS component and why"
>
    The Card; it’s rather complex and has many features but is easy to use.
</Textarea>`
            }
        />
    </React.Fragment>
);

export {TextareaExamples};

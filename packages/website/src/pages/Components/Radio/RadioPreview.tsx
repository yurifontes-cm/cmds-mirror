import React from 'react';
import {Radio} from '@cmds/radio';
import {Spacing} from '../../../components/Spacing';

const RadioPreview = () => {

    return (
    <Spacing between="32">
        <div>
            <Spacing below="16">
                <h4 className="doc-h4">Radio type</h4>
            </Spacing>
            <Radio
                defaultChecked={true}
                onChange={() => {}}
                id="preview-apple"
                label="Apples"
                name="fruit"
            />
            <Radio
                onChange={() => {}}
                id="preview-pear"
                label="Pears"
                name="fruit"
            />
        </div>
    </Spacing>
)
            };

export {RadioPreview};

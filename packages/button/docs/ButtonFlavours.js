import React from 'react';
import {Button} from '../../button/src';

const ButtonFlavours = () => (
    <div>
        <Button text="Button text" />
        <Button isDanger={true}
            text="Button text"
        />
        <Button isSecondary={true}
            text="Button text"
        />
        <Button hasArrowIcon={true}
            text="Button text"
        />
        <Button disabled={true}
            text="Button text"
        />
        <Button text="Button text"
            url="http://myurl.com"
        />
    </div>
);

export {ButtonFlavours};

import React from 'react';
import { Button } from '../../button';

const ButtonFlavours = () => (
    <div>
        <Button text="Button text" />
        <Button text="Button text" isDanger={true} />
        <Button text="Button text" isSecondary={true} />
        <Button text="Button text" hasArrowIcon={true} />
        <Button text="Button text" url="http://myurl.com" />
        <Button text="Button text" disabled />
    </div>
);

export { ButtonFlavours };

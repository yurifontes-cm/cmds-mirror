import {addDecorator} from '@storybook/react';
import {setDefaults, withInfo} from '@storybook/addon-info';

addDecorator((story, context) => withInfo()(story)(context));
// addon-info
setDefaults({
    header: false,
    inline: true,
    styles: {border: 'none'},
});

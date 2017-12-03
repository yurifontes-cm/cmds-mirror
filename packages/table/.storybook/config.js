import {configure} from '@storybook/react';
import '../../../storybook/config.js';

function loadStories() {
    require('../stories');
}

configure(loadStories, module);

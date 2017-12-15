import React from 'react';
import {Button} from '../../button/src';
import '../src/index.scss';

const FixedHeaderLayout = () => (
    <div class="cmds-l-fixed-header">
        <div class="cmds-l-fixed-header__header cmds-header cmds-spacing--inner-large">
            <h2>How to piece together the Fixed Header Layout</h2>
            <p class="cmds-heading-supplementary">Instructions</p>
        </div>
        <div class="cmds-l-fixed-header__main cmds-spacing--inner-large">
            <p>The Fixed Header Layout uses classes from the global styles of CMDS.</p>
            <ol>
                <li>Start with the wrapper: <code>cmds-l-fixed-header</code>. Both the header and main content area need to be wrapped with an element (such as a <code>div</code>) that has this class.</li>
                <li>The two direct children of the wrapper are <code>cmds-l-fixed-header__header</code> and <code>cmds-l-fixed-header__main</code>, which are the header and main content areas of the layout, respectively.</li>
                <li>To add the base visual styles to the header, use the class <code>cmds-header</code> in conjunction with <code>cmds-l-fixed-header__main</code>.</li>
            </ol>
            <h2>Below is some veggie ipsum</h2>
            <p>Veggies es bonus vobis, proinde vos postulo essum magis kohlrabi welsh onion daikon amaranth tatsoi tomatillo melon azuki bean garlic.</p>
            <p>Gumbo beet greens corn soko endive gumbo gourd. Parsley shallot courgette tatsoi pea sprouts fava bean collard greens dandelion okra wakame tomato. Dandelion cucumber earthnut pea peanut soko zucchini.</p>
            <p>Turnip greens yarrow ricebean rutabaga endive cauliflower sea lettuce kohlrabi amaranth water spinach avocado daikon napa cabbage asparagus winter purslane kale. Celery potato scallion desert raisin horseradish spinach carrot soko. Lotus root water spinach fennel kombu maize bamboo shoot green bean swiss chard seakale pumpkin onion chickpea gram corn pea. Brussels sprout coriander water chestnut gourd swiss chard wakame kohlrabi beetroot carrot watercress. Corn amaranth salsify bunya nuts nori azuki bean chickweed potato bell pepper artichoke.</p>
        </div>
    </div>
);

export {FixedHeaderLayout};

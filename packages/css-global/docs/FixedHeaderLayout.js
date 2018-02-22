import React from 'react';
import {Button} from '../../button/src';
import '../src/index.scss';

const FixedHeaderLayout = () => (
    <div className="cmds-l-fixed-header">
        <div className="cmds-l-fixed-header__header cmds-header cmds-spacing--inner-large">
            <Button appearance="primary"
                href="http://campaignmonitor.com"
            >
                Campaign Monitor
            </Button>
        </div>
        <div className="cmds-l-fixed-header__main cmds-spacing--inner-large">
            <p>Veggies es bonus vobis, proinde vos postulo essum magis kohlrabi welsh onion daikon amaranth tatsoi tomatillo melon azuki bean garlic.</p>
            <p>Gumbo beet greens corn soko endive gumbo gourd. Parsley shallot courgette tatsoi pea sprouts fava bean collard greens dandelion okra wakame tomato. Dandelion cucumber earthnut pea peanut soko zucchini.</p>
            <p>Turnip greens yarrow ricebean rutabaga endive cauliflower sea lettuce kohlrabi amaranth water spinach avocado daikon napa cabbage asparagus winter purslane kale. Celery potato scallion desert raisin horseradish spinach carrot soko. Lotus root water spinach fennel kombu maize bamboo shoot green bean swiss chard seakale pumpkin onion chickpea gram corn pea. Brussels sprout coriander water chestnut gourd swiss chard wakame kohlrabi beetroot carrot watercress. Corn amaranth salsify bunya nuts nori azuki bean chickweed potato bell pepper artichoke.</p>
        </div>
    </div>
);

export {FixedHeaderLayout};

import React, {PureComponent} from 'react';
import './CardLayout.scss';

interface CardLayoutProps {
    /**
     * Child elements. Must be `<Card>` component.
     */
    children: React.ReactNode | React.ReactNode[];
}

/**
 * The Card layout is used to lay out a number of [Cards](/#/card/). The layout controls the spacing. The maximum width needs to be specified in a parent element of the `<CardLayout>`.
 */
const CardLayout = ({children}: CardLayoutProps) => (
    <div className="cmds-l-card-layout">
        {React.Children.toArray(children).map((cardLayoutItem: any, index: number) => {
            return <div className="cmds-l-card-layout__item">{cardLayoutItem}</div>;
        })}
    </div>
);

export {CardLayout};

import React from 'react';
import classNames from 'classnames';
import './CardLayout.scss';

interface CardLayoutProps {
    /**
     * Contents of the Card layout. Must be `<Card>` component.
     */
    children: React.ReactNode | React.ReactNode[];
    /**
     * Signals if the components of the layout are selectable.
     */
    isSelectable?: boolean;
}

/**
 * The Card layout is used to lay out a number of [Cards](/#/card/). The layout controls the spacing, and `isSelectable={true}` will
 * adjust spacing to accommodate selectable Cards. The maximum width needs to be specified in a parent element of the `<CardLayout>`.
 */
const CardLayout = ({children, isSelectable}: CardLayoutProps) => {
    const cardLayoutClassList = classNames({
        'cmds-l-card-layout': true,
        'cmds-l-card-layout--selectable': isSelectable,
    });

    return (
        <div className={cardLayoutClassList}>
            {React.Children.toArray(children).map((cardLayoutItem: any, index: number) => {
                return <div className="cmds-l-card-layout__item">{cardLayoutItem}</div>;
            })}
        </div>
    );
};

export {CardLayout};

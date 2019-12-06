import React, {PureComponent} from 'react';
import './CardLayout.scss';

interface CardLayoutProps {
    /**
     * Child elements. Must be `<Card>` component.
     */
    children: React.ReactNode | React.ReactNode[];
}
/**
 * Write your component purpose here.
 */
const CardLayout = ({children}: CardLayoutProps) => (
    <div className="cmds-l-card-layout">
        {React.Children.toArray(children).map((cardLayoutItem: any, index: number) => {
            return <div className="cmds-l-card-layout__item">{cardLayoutItem}</div>;
        })}
    </div>
);

export { CardLayout };

import React, {useState, useEffect} from 'react';
import {Logo} from '../../components/Logo';
import {Sidebar, SidebarCategory} from '../../components/Sidebar';
import {NavLink} from 'react-router-dom';
import {navigationData} from '../../data/navigationData';
import {publicComponentFilter} from '../../utils';

const Navigation = () => {
    const [activeCategory, setActiveCategory] = useState('');

    const componentNavigation = navigationData
        .filter((el) => {
            return !['CardLayout', 'Modal', ...(!IS_PUBLIC ? [] : publicComponentFilter)].includes(el.name);
        })
        .map((x, index) => {
            return {
                to: `/components/${x.folderName}`,
                title: x.name,
            };
        });

    const activateCategory = (categoryName) => {
        const newActiveCategory = activeCategory === categoryName ? '' : categoryName;

        setActiveCategory(newActiveCategory);
    };

    const foundationNavigation = [
        {to: '/foundation/design-principles', title: 'Design principles'},
        {to: '/foundation/typography', title: 'Typography'},
        {to: '/foundation/color', title: 'Color'},
        {to: '/foundation/elevation', title: 'Elevation'},
        {to: '/foundation/tokens', title: 'Tokens'},
    ];

    const foundationHelpers = [{to: '/foundation/helpers', title: 'Helpers'}];

    const overviewNavigation = [
        {to: '/overview/getstarted', title: 'Get started'},
        {to: '/overview/browse', title: 'Browse components'},
        {to: '/overview/component-markup', title: 'Component markup'},
        {to: '/overview/css-library', title: 'CSS Library'},
        {to: '/overview/theming', title: 'Theming'},
        {to: '/overview/contributing', title: 'Contributing'},
        {to: '/overview/status', title: 'Component status'},
    ];

    const privateOverviewNavigation = [
    ];

    return (
        <Sidebar
            logoSlot={
                <NavLink to="/">
                    <Logo />
                </NavLink>
            }>
            <SidebarCategory
                categoryId="overview"
                title="Overview"
                onOpen={() => {
                    activateCategory('getstarted');
                }}
                isActive={activeCategory === 'getstarted'}
                categoryItems={[...(IS_PUBLIC ? [] : privateOverviewNavigation), ...overviewNavigation]}
            />

            <SidebarCategory
                categoryId="foundation"
                title="Foundation"
                onOpen={() => {
                    activateCategory('foundation');
                }}
                isActive={activeCategory === 'foundation'}
                categoryItems={[...foundationNavigation, ...(IS_PUBLIC ? [] : foundationHelpers)]}
            />

            <SidebarCategory
                categoryId="ui-patterns"
                title="UI Patterns"
                onOpen={() => {
                    activateCategory('ui-patterns');
                }}
                isActive={activeCategory === 'ui-patterns'}
                categoryItems={[
                    // {to: '/ui-patterns/forms', title: 'Forms'},
                    {to: '/ui-patterns/composition', title: 'Composition'},
                    {to: '/ui-patterns/layout', title: 'Layout'},
                    {to: '/ui-patterns/mobile', title: 'Mobile Layouts'},
                    {to: '/ui-patterns/private-labelling', title: 'Private labelling'},
                    {to: '/ui-patterns/states', title: 'Interactive states'},
                    {to: '/ui-patterns/selection-patterns', title: 'Selection patterns'},
                    {to: '/ui-patterns/buttons-links', title: 'Buttons and links'},
                    {to: '/ui-patterns/dialogs', title: 'Dialogs'},
                    {to: '/ui-patterns/tables', title: 'Tables'},
                    {to: '/ui-patterns/toggles-checkboxes', title: 'Toggles vs. checkboxes'},
                    {to: '/ui-patterns/search', title: 'Searching and filtering'},
                    {to: '/ui-patterns/tooltips', title: 'Tooltips'},
                    {to: '/ui-patterns/empty-states', title: 'Empty states'},
                    {to: '/ui-patterns/errors', title: 'Errors'},
                    {to: '/ui-patterns/data-visualisation', title: 'Data visualisation'},
                    // {to: '/ui-patterns/loading', title: 'Loading'},
                    // {to: '/ui-patterns/notifications', title: 'Notifications'},
                    // {to: '/ui-patterns/scrolling', title: 'Scrolling'},
                ]}
            />

            <SidebarCategory
                categoryId="writing"
                title="Writing"
                onOpen={() => {
                    activateCategory('writing');
                }}
                isActive={activeCategory === 'writing'}
                categoryItems={[
                    {to: '/writing/voice-and-tone', title: 'Voice and tone'},
                    {to: '/writing/acronyms-initialisms', title: 'Acronyms and initialisms'},
                    {to: '/writing/addressing-users', title: 'Addressing users'},
                    {to: '/writing/brands-companies-products', title: 'Brands, companies, products'},
                    {to: '/writing/capitalization', title: 'Capitalization'},
                    {to: '/writing/currency', title: 'Currency'},
                    {to: '/writing/dates-and-times', title: 'Dates and times'},
                    {to: '/writing/errors', title: 'Errors'},
                    {to: '/writing/file-extensions', title: 'File extensions'},
                    {to: '/writing/lists', title: 'Lists'},
                    {to: '/writing/log-in-sign-up', title: 'Log in, sign up'},
                    {to: '/writing/numbers', title: 'Numbers'},
                    {to: '/writing/punctuation', title: 'Punctuation'},
                    {to: '/writing/ui-elements', title: 'UI elements'},
                    {to: '/writing/validation', title: 'Validation'},
                    {to: '/writing/word-list', title: 'Word list'},
                    {to: '/writing/avoid-list', title: 'Words and phrases to avoid'},
                ]}
            />
            <SidebarCategory
                categoryId="components"
                title="Components"
                onOpen={() => {
                    activateCategory('components');
                }}
                isActive={activeCategory === 'components'}
                categoryItems={componentNavigation}
            />
        </Sidebar>
    );
};

export {Navigation};

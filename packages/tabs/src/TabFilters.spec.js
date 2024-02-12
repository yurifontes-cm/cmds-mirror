import {render, fireEvent} from '@testing-library/react';
import {act} from 'react-dom/test-utils';
import '@testing-library/jest-dom/extend-expect';
import userEvent from '@testing-library/user-event';
import React from 'react';
import {TabFilters} from './TabFilters';

describe('TabFilters', () => {
    it('when Right arrow and Enter key is pressed, should focus next tab, or first tab if focused on the last tab', () => {
        const onSelectMock = jest.fn();

        const {container} = render(
            <TabFilters
                id="focus-test"
                onSelect={onSelectMock}
                tabs={[
                    {id: 'ryan', label: 'Ryan Yu'},
                    {id: 'chris', label: 'Chris Wright'},
                    {id: 'georgie', label: 'Georgie Cooke', supplementaryText: '2015'}
                ]} />
        );

        const firstTab = container.querySelector('.qa-tab-filters-focus-test-ryan');
        const lastTab = container.querySelector('.qa-tab-filters-focus-test-georgie');

        act(() => firstTab.focus());

        fireEvent.keyDown(document.activeElement, {key: 'ArrowRight', code: 'ArrowRight'});
        expect(document.activeElement).toEqual(document.querySelector('.qa-tab-filters-focus-test-chris'));
        userEvent.keyboard('{Enter}');
        expect(onSelectMock).toHaveBeenCalled();

        act(() => lastTab.focus());

        fireEvent.keyDown(lastTab, {key: 'ArrowRight', code: 'ArrowRight'});
        expect(document.activeElement).toEqual(document.querySelector('.qa-tab-filters-focus-test-ryan'));
        userEvent.keyboard('{Enter}');
        expect(onSelectMock).toHaveBeenCalled();
    });

    it('when Left arrow and Enter key is pressed, should focus previous tab, or last tab if focused on the first tab', () => {
        const onSelectMock = jest.fn();

        const {container} = render(
            <TabFilters
                id="focus-test"
                onSelect={onSelectMock}
                tabs={[
                    {id: 'ryan', label: 'Ryan Yu'},
                    {id: 'chris', label: 'Chris Wright'},
                    {id: 'georgie', label: 'Georgie Cooke', supplementaryText: '2015'}
                ]} />
        );

        const firstTab = container.querySelector('.qa-tab-filters-focus-test-ryan');
        const lastTab = container.querySelector('.qa-tab-filters-focus-test-georgie');

        act(() => firstTab.focus());

        fireEvent.keyDown(document.activeElement, {key: 'ArrowLeft', code: 'ArrowLeft'});
        expect(document.activeElement).toEqual(document.querySelector('.qa-tab-filters-focus-test-georgie'));
        userEvent.keyboard('{Enter}');
        expect(onSelectMock).toHaveBeenCalled();

        act(() => lastTab.focus());

        fireEvent.keyDown(lastTab, {key: 'ArrowLeft', code: 'ArrowLeft'});
        expect(document.activeElement).toEqual(document.querySelector('.qa-tab-filters-focus-test-chris'));
        userEvent.keyboard('{Enter}');
        expect(onSelectMock).toHaveBeenCalled();
    });

});

import React, {useEffect, useState, useRef} from 'react';
import {useHTMLDialog} from './useHTMLDialog';
import {QuickMenuDialog} from './QuickMenuDialog';
import {fetchGlobalPathData} from './api';
import {GlobalSearchType, ToGlobalSearchResult, CmGlobalPathResult} from './models';

interface QuickMenuProps {
    clientId: string;
    id: string;
}

/**
 * This is currently living in CMDS because it's an easy way to deliver it to multiple places -
 * this is why all of the classes are still `c-`, as I believe this will be standalone in the future.
 */

const QuickMenu = ({clientId, id = 'quick-menu'}: QuickMenuProps) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [globalPathData, setGlobalPathData] = useState<CmGlobalPathResult[]>([]);

    const navigationItems =
        globalPathData.length > 0
            ? globalPathData.map((globalData) => {
                  return ToGlobalSearchResult(globalData);
              })
            : [];
    const globalSearchableValues =
        globalPathData.length > 0
            ? globalPathData
                  .filter((globalPath) => !!globalPath.searchKey)
                  .map((globalData) => {
                      return ToGlobalSearchResult(globalData, GlobalSearchType.Searchable);
                  })
            : [];

    const dialogRef = useRef(null);

    const loadGlobalPathData = async () => {
        const res = await fetchGlobalPathData(clientId);

        setGlobalPathData(res as CmGlobalPathResult[]);
    };

    /* The following should be done server side */

    const SEARCHABLE_PAGES = [
        'campaigns-overview',
        'automation-overview',
        'audience-lists',
        'audience-subscribers',
        'audience-suppressions',
    ];

    const searchableItemsDisplayNames: {[key: string]: string} = {
        'campaigns-overview': 'Campaigns',
        'automation-overview': 'Automations',
        'audience-lists': 'Lists',
        'audience-subscribers': 'Subscribers',
        'audience-suppressions': 'Suppressions',
    };

    const searchableItems = globalSearchableValues
        .filter((item) => {
            return SEARCHABLE_PAGES.includes(item.id);
        })
        .map((item) => {
            return {
                ...item,
                displayText: searchableItemsDisplayNames[item.id],
            };
        });

    /* End server side */

    useEffect(() => {
        loadGlobalPathData();
    }, []);

    const handleCloseDialog = () => {
        setSearchTerm('');
    };

    const [isDialogOpen, setDialogOpen] = useHTMLDialog({
        dialogRef,
        onCloseDialog: handleCloseDialog,
    });

    const handleDialogKeydown = (event: KeyboardEvent) => {
        // command k/ control k activates
        const isCommandKey = event.key === 'k';

        if ((isCommandKey && event.metaKey) || (isCommandKey && event.ctrlKey)) {
            event.stopPropagation();
            event.preventDefault();
            setDialogOpen(true);
        }

        if (event.key === 'Escape') {
            handleCloseDialog();
            setDialogOpen(false);
        }
    };

    useEffect(() => {
        document.addEventListener('keydown', handleDialogKeydown);

        return () => {
            document.removeEventListener('keydown', handleDialogKeydown);
        };
    }, []);

    const onUpdateSearchTerm = (searchString: string) => {
        setSearchTerm(searchString);
    };

    return (
        <QuickMenuDialog
            navigationItems={navigationItems}
            searchableItems={searchableItems}
            clientId={clientId}
            searchTerm={searchTerm}
            setSearchTerm={onUpdateSearchTerm}
            id={id}
            ref={dialogRef}
        />
    );
};

export {QuickMenu};

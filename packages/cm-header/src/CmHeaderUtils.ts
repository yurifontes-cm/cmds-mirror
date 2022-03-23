import {NotificationInboxAction} from './CmHeader.types';

export const NO_NOTIFICATIONS_KEY = 'cm-has-no-account-notifications';
export const NOTIFICATIONS_EXPIRY_KEY = 'cm-account-notifications__expires-in';
// one day
export const DEFAULT_EXPIRY = 24 * 60 * 60 * 1000;
export const CURRENT_API_VERSION_HEADER = 'application/vnd.cm-api.v2+json';

export const NOTIFICATION_API_URL = '/accounts-api/notifications';

const handleErrors = (response: Response): Response => {
    if (!response.ok) {
        throw Error(response.statusText);
    }
    return response;
};

export const hasNoNotifications = (): boolean => {
    const now = Date.now();

    let expiresInItem;

    try {
        expiresInItem = localStorage.getItem(NOTIFICATIONS_EXPIRY_KEY);
    } catch {
        // if we detect an error here we'll stop using local storage
        return false;
    }

    if (!expiresInItem) {
        return false;
    }

    const expiresIn = JSON.parse(expiresInItem);

    if (expiresIn < now) {
        localStorage.removeItem(NOTIFICATIONS_EXPIRY_KEY);
        localStorage.removeItem(NO_NOTIFICATIONS_KEY);
        return false;
    }

    return localStorage.getItem(NO_NOTIFICATIONS_KEY) ? true : false;
};

export const setHasNoNotificationsCache = (expiresIn: number) => {
    const now = Date.now();

    const expiryDate = now + expiresIn;

    try {
        localStorage.setItem(NO_NOTIFICATIONS_KEY, 'true');
        localStorage.setItem(NOTIFICATIONS_EXPIRY_KEY, `${expiryDate}`);
    } catch (e) {}
};

// copying from app/js/src/utils/getVerificationToken.ts in the monolith :'(
export const getCmApiTokenFromCookie = (): string => {
    const [name, xsrf] = document.cookie
        .split(';')
        .find((item) => item.trim().startsWith('API-CSRF-TOKEN='))!
        .split('=');

    return xsrf;
};

export const sendNotificationApiRequest = (url: string, data: any, action: NotificationInboxAction) => {
    const tokens = fetch(`/cm-api/getcsrftokens`);
    // map object into FormUrlEncoded format i.e. Action=true&inAppNotificationType=1
    const patchParams = Object.keys(data)
        .map((key) => {
            return encodeURIComponent(key) + '=' + encodeURIComponent(data[key]);
        })
        .join('&');

    tokens
        .then(() => {
            const xsrf = getCmApiTokenFromCookie();

            return fetch(encodeURI(url), {
                headers: {
                    'Content-type': 'application/x-www-form-urlencoded',
                    Accept: CURRENT_API_VERSION_HEADER,
                    'API-XSRF-TOKEN': xsrf,
                },
                method: 'PATCH',
                body: patchParams,
                credentials: 'include',
            });
        })
        .then(handleErrors)
        .then((res) => {
            if (action === NotificationInboxAction.ACTION) {
                return res.json();
            }
            return null;
        })
        .then((response) => {
            if (action !== NotificationInboxAction.ACTION) {
                return;
            }

            // eslint-disable-next-line dot-notation
            const link = response['_links'].action.href;

            if (link) {
                window.location.assign(link);
            }
        });
};

export const fetchNotificationData = () =>
    fetch(NOTIFICATION_API_URL, {
        method: 'GET',
        credentials: 'include',
    })
        .then(handleErrors)
        .then((res) => res.json())
        .catch(() => {
            return [];
        })
        .then((response) => {
            const notifications = response.data;

            if (notifications.length === 0) {
                setHasNoNotificationsCache(DEFAULT_EXPIRY);
            }

            return notifications;
        });

export {handleErrors};

type ClientListItem = {
    name: string;
    id: string;
};

export const getFilteredClients = (clients: ClientListItem[], searchFilter?: string) => {
    return searchFilter === undefined ? clients : clients.filter(({name}) => {

        const lowerCaseName = name.toLocaleLowerCase();

        const searchFilterLowerCase = searchFilter.toLowerCase();

        return lowerCaseName.includes(searchFilterLowerCase);

    });

}
/**
 * Takes a domNode and returns an array of focusable elements. Excludes disabled.
 * @param domNode HTML Element
 */
export const getFocusableElements = (domNode: HTMLElement) => {
    if (!domNode) {
        return null;
    }
    return Array.from(domNode.querySelectorAll('input, select, textarea, a:not(.is-disabled), button:not([disabled])'));
};

/**
 * Keyboard behaviour for entering a menu
 * @param domNode
 */
export const focusFirstElement = (domNode: HTMLElement) => {
    const focusableElements = getFocusableElements(domNode);

    if (!focusableElements) {
        return;
    }

    const [firstFocusableEl] = focusableElements;

    (firstFocusableEl as HTMLElement).focus();
};

/**
 * Focuses the last item within a dom node
 * @param domNode HTML Element
 */
export const focusLastElement = (domNode: HTMLElement) => {
    const focusableElements = getFocusableElements(domNode);

    if (!focusableElements) {
        return;
    }

    const [lastFocusableEl] = focusableElements.slice(-1);

    (lastFocusableEl as HTMLElement).focus();
};

/**
 * Seeks an element within a menu by its first letter
 * @param domNode
 * @param key
 */
export const focusFirstLetterElement = (domNode: HTMLElement, key: string) => {
    const {activeElement} = document;

    const focusableElements = getFocusableElements(domNode);

    if (!focusableElements) {
        return;
    }

    const currentIndex = focusableElements.findIndex((el) => el === activeElement);

    const remainingFocusableElements = focusableElements.slice(currentIndex + 1);

    const focusableTexts = remainingFocusableElements.map((item) => item.textContent!.charAt(0).toLowerCase());

    const foundFocusableIndex = focusableTexts.findIndex((element) => key === element);

    const nextIndex = foundFocusableIndex + currentIndex + 1;

    const nextFocusElement = focusableElements[nextIndex];

    (nextFocusElement as HTMLElement).focus();
};

/**
 * Cycles keyboard down within a menu
 * @param domNode HTML Element of menu
 */
export const focusNextElementInList = (domNode: HTMLElement) => {
    const focusableElements = getFocusableElements(domNode);

    if (!focusableElements) {
        return;
    }

    const {activeElement} = document;

    const [firstFocusableEl] = focusableElements;

    const currentIndex = focusableElements.findIndex((el) => el === activeElement);

    if (currentIndex === focusableElements.length - 1) {
        (firstFocusableEl as HTMLElement).focus();
        return;
    }

    const nextFocusableElement = focusableElements[currentIndex + 1];

    (nextFocusableElement as HTMLElement).focus();
};

/**
 * Cycles keyboard up within a menu
 * @param domNode HTML Element of menu
 */
export const focusPreviousElementInList = (domNode: HTMLElement) => {
    const focusableElements = getFocusableElements(domNode);

    if (!focusableElements) {
        return;
    }

    const {activeElement} = document;

    const currentIndex = focusableElements.findIndex((el) => el === activeElement);

    if (currentIndex === -1) {
        return;
    }

    if (currentIndex === 0) {
        const [nextFocusableElement] = focusableElements.slice(-1);

        (nextFocusableElement as HTMLElement).focus();
        return;
    }

    const nextFocusableElement = focusableElements[currentIndex - 1];

    (nextFocusableElement as HTMLElement).focus();
};

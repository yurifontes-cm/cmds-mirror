const NO_NOTIFICATIONS_KEY = 'cm-has-no-account-notifications';
const NOTIFICATIONS_EXPIRY_KEY = 'cm-account-notifications__expires-in';
// one day
const DEFAULT_EXPIRY = 24 * 60 * 60;
const CURRENT_API_VERSION_HEADER = 'application/vnd.cm-api.v2+json';

const NOTIFICATION_API_URL = '/cm-api/accounts/notifications';

export const handleErrors = (response: Response): Response => {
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
    // if (this.isPrivateMode) {
    //     return;
    // }

    const now = Date.now();

    const expiryDate = now + expiresIn;

    localStorage.setItem(NO_NOTIFICATIONS_KEY, 'true');
    localStorage.setItem(NOTIFICATIONS_EXPIRY_KEY, `${expiryDate}`);
};

// copying from app/js/src/utils/getVerificationToken.ts in the monolith :'(
export const getCmApiTokenFromCookie = (): string => {
    const [name, xsrf] = document.cookie
        .split(';')
        .find((item) => item.trim().startsWith('API-CSRF-TOKEN='))!
        .split('=');

    return xsrf;
};

export const sendApiRequest = (url: string, data: any): Promise<Response> => {
    const tokens = fetch(`/cm-api/getcsrftokens`);
    // map object into FormUrlEncoded format i.e. Action=true&inAppNotificationType=1
    const patchParams = Object.keys(data)
        .map((key) => {
            return encodeURIComponent(key) + '=' + encodeURIComponent(data[key]);
        })
        .join('&');

    return tokens.then(() => {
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
    });
};

export const fetchNotificationData = () =>
    fetch(NOTIFICATION_API_URL, {
        method: 'GET',
        credentials: 'include',
    })
        .then(handleErrors)
        .then((res) => res.json())
        .then((response) => {
            const notifications = response.data;

            // this.setState({
            //     notifications,
            // });

            if (notifications.length === 0) {
                // this.setHasNoNotificationsCache(DEFAULT_EXPIRY);
            }

            return notifications;
        });

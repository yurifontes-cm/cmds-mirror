

// due to some weird quirk, any new screenshot needs to go first


describe('Spacing', () => {
    beforeAll(async () => {
        await page.goto('http://localhost:9091');

    });

    const failureThreshold = '0.39';

    const snapshotSettings = {
        failureThreshold,
        failureThresholdType: 'percent'
    }

    it('should match the screenshot for Inner-x-small', async () => {

        await page.click('div[data-name="Spacing"]');
        await page.waitForSelector('a[data-name="Inner x-small"]');
        await page.click('a[data-name="Inner x-small"]');
        const screenshot = await page.screenshot();

        expect(screenshot).toMatchImageSnapshot(snapshotSettings);

    });

    it('should match the screenshot for Inner-small', async () => {
        await page.click('div[data-name="Spacing"]');
        await page.waitForSelector('a[data-name="Inner small"]');
        await page.click('a[data-name="Inner small"]');
        const screenshot = await page.screenshot();

        expect(screenshot).toMatchImageSnapshot(snapshotSettings);

    });
});

describe('Grid Layout', () => {
    beforeAll(async () => {
        await page.goto('http://localhost:9091');
    });

    const failureThreshold = '0.39';

    const snapshotSettings = {
        failureThreshold,
        failureThresholdType: 'percent'
    }

    it('should match the screenshot of Card Grid for Segment', async () => {
        await page.click('a[data-name="Card grid for Segment"]');
        const screenshot = await page.screenshot();

        expect(screenshot).toMatchImageSnapshot(snapshotSettings);

    });

    it('should match the screenshot of Card Grid', async () => {
        await page.click('a[data-name="Card grid"]');
        const screenshot = await page.screenshot();

        expect(screenshot).toMatchImageSnapshot(snapshotSettings);

    });
    

    it('should match the screenshot of 2 Column grid Split', async () => {
        await page.click('a[data-name="2 Columns - split"]');
        const screenshot = await page.screenshot();

        expect(screenshot).toMatchImageSnapshot(snapshotSettings);

    });
    
    it('should match the screenshot of 2 Column grid', async () => {
        await page.click('a[data-name="2 Columns"]');
        const screenshot = await page.screenshot();

        expect(screenshot).toMatchImageSnapshot(snapshotSettings);

    });

    
});

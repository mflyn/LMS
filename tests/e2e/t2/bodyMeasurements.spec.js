const { test, expect } = require('@playwright/test');
const { createT2WebRuntime } = require('./webRuntime');

test('parent measures, reopens, corrects and removes a private measurement', async ({ page }, info) => {
  const runtime = await createT2WebRuntime();
  try {
    const issues = [];
    page.on('pageerror', error => issues.push(error.name));
    page.on('console', message => {
      if (['warning', 'error'].includes(message.type())) issues.push(message.type());
    });
    const button = name => page.getByRole('button', { name, exact: true });
    const { parent, child } = runtime.fixture.actors;
    await page.goto(runtime.webUrl + '/login');
    await page.getByLabel('用户名').fill(parent.username);
    await page.getByLabel('密码', { exact: true }).fill(parent.password);
    await button('登录').click();
    await expect(page).toHaveURL(runtime.webUrl + '/app/today');
    await page.getByRole('navigation', { name: '家长导航' }).getByRole('link', { name: '记录', exact: true }).click();
    await expect(page).toHaveURL(runtime.webUrl + '/app/logs');
    await page.getByLabel('当前孩子').selectOption(child.childId);
    await button('身高体重').click();
    const dialog = page.getByRole('dialog', { name: '身高体重' });
    await expect(dialog).toContainText('暂无测量记录');
    const date = await dialog.getByLabel('测量日期').inputValue();
    await dialog.getByLabel('身高（cm）').fill('132.5');
    await dialog.getByLabel('体重（kg）').fill('32.25');
    await button('保存测量').click();
    await expect(dialog.getByRole('row', { name: /132\.5/ })).toContainText('32.25');
    await page.reload();
    await button('身高体重').click();
    await expect(dialog.getByRole('row', { name: /132\.5/ })).toContainText(date);
    for (const width of [1280, 360]) {
      await page.setViewportSize({ width, height: 800 });
      await expect(page.locator('iframe#webpack-dev-server-client-overlay')).toHaveCount(0);
      expect(await dialog.evaluate(el => el.scrollWidth <= el.clientWidth && el.getBoundingClientRect().right <= window.innerWidth)).toBe(true);
      for (const name of ['编辑 ' + date, '删除 ' + date]) {
        const box = await button(name).boundingBox();
        expect(Math.min(box.width, box.height)).toBeGreaterThanOrEqual(44);
      }
      await page.screenshot({ path: info.outputPath('measure-' + width + '.png') });
    }
    await button('编辑 ' + date).click();
    await dialog.getByLabel('体重（kg）').fill('32.5');
    await button('保存修改').click();
    await expect(dialog.getByRole('cell', { name: '32.5', exact: true })).toBeVisible();
    await button('删除 ' + date).click();
    await button('确认删除').click();
    await expect(dialog).toContainText('暂无测量记录');
    await button('关闭').click();
    await expect(dialog).toHaveCount(0);
    expect(issues).toEqual([]);
  } finally {
    await runtime.stop();
  }
});

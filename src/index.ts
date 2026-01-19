/**
 * 入口文件
 *
 * 本文件为默认扩展入口文件，如果你想要配置其它文件作为入口文件，
 * 请修改 `extension.json` 中的 `entry` 字段；
 *
 * 请在此处使用 `export`  导出所有你希望在 `headerMenus` 中引用的方法，
 * 方法通过方法名与 `headerMenus` 关联。
 *
 * 如需了解更多开发细节，请阅读：
 * https://prodocs.lceda.cn/cn/api/guide/
 */
// eslint-disable-next-line @typescript-eslint/no-unused-vars
export function activate(status?: 'onStartupFinished', arg?: string): void {}

export function openAbout(): void {
	eda.sys_IFrame.openIFrame('/iframe/about.html', 400, 200, 'about');
}

export function openCalcRect(): void {
	eda.sys_IFrame.openIFrame('/iframe/calcRect.html', 400, 600, 'calc-rect', { minimizeButton: true });
}

export function openCalcCircle(): void {
	eda.sys_IFrame.openIFrame('/iframe/calcCircle.html', 400, 600, 'calc-circle', { minimizeButton: true });
}

export function openCalcResonance(): void {
	eda.sys_IFrame.openIFrame('/iframe/calcResonance.html', 400, 600, 'calc-resonance', { minimizeButton: true });
}

export function openNXPTagsMain(): void {
	eda.sys_IFrame.openIFrame('/iframe/nxpTagsMain.html', 1000, 600, 'calc-resonance', { maximizeButton: true, minimizeButton: true });
}

export function openNXPBoostMain(): void {
	eda.sys_IFrame.openIFrame('/iframe/nxpBoostMain.html', 1000, 600, 'calc-resonance', { maximizeButton: true, minimizeButton: true });
}

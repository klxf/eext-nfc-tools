// eslint-disable-next-line @typescript-eslint/no-unused-vars
const cgh = {
	connectCode: '',
	host: '',
	clientId: '',

	checkConnectCode: function (code) {
		const pattern = /^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}@[a-zA-Z]+:\/{2}[^\s]+$/;
		return pattern.test(code);
	},
	init: function (connectCode) {
		if (!this.checkConnectCode(connectCode)) {
			throw new Error('Invalid connect code format');
		}
		const [uuidPart, hostPart] = connectCode.split('@');
		this.connectCode = connectCode;
		this.host = hostPart;
		this.clientId = uuidPart;
	},
	getGameInfo: async function () {
		const url = this.host + '/api/v2/game/' + this.clientId;
		const response = await eda.sys_ClientUrl.request(url, 'GET');
		if (response.status !== 200) {
			throw new Error('Failed to fetch game info');
		}
		return await response.json();
	},
	setStrength: async function (obj) {
		const url = this.host + '/api/v2/game/' + this.clientId + '/strength';
		const body = JSON.stringify(obj);
		const response = await eda.sys_ClientUrl.request(url, 'POST', body, { headers: { 'Content-Type': 'application/json' } });
		if (response.status !== 200) {
			throw new Error('Failed to set strength');
		}
		return await response.json();
	},
	fire: async function (strength, time, override, pulseId) {
		const url = this.host + '/api/v2/game/' + this.clientId + '/action/fire';
		const body = JSON.stringify({ strength, time, override, pulseId });
		const response = await eda.sys_ClientUrl.request(url, 'POST', body, { headers: { 'Content-Type': 'application/json' } });
		if (response.status !== 200) {
			throw new Error('Failed to fire');
		}
		return await response.json();
	},
};

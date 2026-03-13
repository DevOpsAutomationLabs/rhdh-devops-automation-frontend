import { DeployPluginGetEnvsApi} from './types';
import { DiscoveryApi, IdentityApi } from '@backstage/core-plugin-api';

export class DeployPluginGetEnvsClient implements DeployPluginGetEnvsApi {
	private readonly discoveryApi: DiscoveryApi;
	private readonly identityApi: IdentityApi;
	constructor(options: {
		discoveryApi: DiscoveryApi;
		identityApi: IdentityApi;
	}) {
		this.discoveryApi = options.discoveryApi;
		this.identityApi = options.identityApi;
	}
	private async handleResponse(response: Response): Promise<any> {
		if (!response.ok) {
			throw new Error();
		}
		return await response.json();
	}
	
	
	async getEnvs(appId: string): Promise<{ envsList: []; }> {
		const url = `${await this.discoveryApi.getBaseUrl('devops-automation-backend')}/deploy/getEnvironments/${appId}`;

		const { token: idToken } = this.identityApi ? await this.identityApi.getCredentials() : { token: null };

		const response = await fetch(url, {
			method: 'GET',
			headers: {
				...(idToken && { Authorization: `Bearer ${idToken}` }),
			},
		});
		return await this.handleResponse(response);
	}

}
import { DeployPluginGetActivitiesApi} from './types';
import { DiscoveryApi, IdentityApi } from '@backstage/core-plugin-api';

export class DeployPluginGetActivitiesClient implements DeployPluginGetActivitiesApi {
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
			const errorText = await response.text()
			throw new Error(errorText);
		}
		return await response.json();
	}
	

	
	
	
	async getActivities(): Promise<{ accList: InterfaceCurrentActivityInfo[]; }> {
		const url = `${await this.discoveryApi.getBaseUrl('devops-automation-backend')}/deploy/getCurrentActivities`;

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
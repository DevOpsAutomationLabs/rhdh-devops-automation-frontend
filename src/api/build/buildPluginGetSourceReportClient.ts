import { InterfaceSourceActivityReport, BuildPluginGetSourceReportApi } from './types';
import { DiscoveryApi, IdentityApi } from '@backstage/core-plugin-api';

export class BuildPluginGetSourceReportClient implements BuildPluginGetSourceReportApi {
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
	

	
	
	
	async getSourceReport(projectId:string): Promise<{ recentSourceList: InterfaceSourceActivityReport[]; }> {
		const url = `${await this.discoveryApi.getBaseUrl('devops-automation-backend')}/build/getReportSourceActivities/${projectId}`;
		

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
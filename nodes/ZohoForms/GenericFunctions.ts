import type {
	IExecuteFunctions,
	IHookFunctions,
	IDataObject,
	ILoadOptionsFunctions,
	JsonObject,
	IHttpRequestMethods,
	IHttpRequestOptions,
} from 'n8n-workflow';
import { LoadedLayoutsForm, ZohoFormsOAuth2ApiCredentials } from './types';
import { NodeApiError, NodeOperationError } from 'n8n-workflow';



export function throwOnErrorStatus(
	this: IExecuteFunctions | IHookFunctions | ILoadOptionsFunctions,
	responseData: {
		error?: Array<{ description: string; message: string }>;
	},
) {
	if (responseData.error?.[0].description) {
        throw new NodeOperationError(this.getNode(), responseData as Error);
	}
}

export async function zohoFormsApiRequest(
	this: IExecuteFunctions | IHookFunctions | ILoadOptionsFunctions,
	method: IHttpRequestMethods,
	endpoint: string,
	body: IDataObject = {},
	qs: IDataObject = {},
	headers: IDataObject = {},
) {
	const { oauthTokenData } =  await this.getCredentials<ZohoFormsOAuth2ApiCredentials>("zohoFormsOAuth2Api")
	const options: IHttpRequestOptions = {
		headers: {
			...headers,
			"User-Agent":"n8n-zohoforms"
		},
		body: {
			data: [body],
		},
		method,
		qs,
		url: `https://forms.${getDomain(oauthTokenData.api_domain)}/${endpoint}`,
		json: true,
	};

	if (!Object.keys(body).length) delete options.body;
	if (!Object.keys(qs).length) delete options.qs;

	try {
		const responseData = await this.helpers.requestOAuth2.call(
			this,
			'zohoFormsOAuth2Api',
			options
		);

		if (responseData === undefined) return [];

		throwOnErrorStatus.call(this, responseData as IDataObject);

		return responseData;
	} catch (error) {
		error = error as JsonObject;

		const args = error
			? {
					message:
						error?.error?.error?.[0]?.message ||
						'The Zoho Forms API returned an error.',
					description: JSON.stringify(
						error?.error?.error?.[0]?.description
					),
			  }
			: undefined;

		throw new NodeApiError(this.getNode(), error as JsonObject, args);
	}
}

export async function getPicklistFormOptions(
	this: ILoadOptionsFunctions,
) {
	const responseData = (await zohoFormsApiRequest.call(
		this,
		'GET',
		'api/zforms',
		{},
		{}
	)) as LoadedLayoutsForm;

	const pickListOptions = responseData.forms

	if (!pickListOptions) return [];

	return pickListOptions.map((option) => ({
		name: option.display_name,
		value: option.link_name,
	}));
}

export function getDomain(domain: string): string | undefined {
    const value: { [key: string]: string } = {
        ".com": "zoho.com",
        ".eu": "zoho.eu",
        ".com.cn": "zoho.com.cn",
        ".com.au": "zoho.com.au",
        ".in": "zoho.in",
        ".ca": "zohocloud.ca",
        ".sa": "zoho.sa",
        ".jp": "zoho.jp"
    };
    const suffixes = new Set(Object.keys(value));
    for (const key of suffixes) {
        if (domain.endsWith(key)) {
            return value[key];
        }
    }
    return undefined;
}

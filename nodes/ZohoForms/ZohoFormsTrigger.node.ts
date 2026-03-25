import type {
	IHookFunctions,
	ILoadOptionsFunctions,
	IWebhookFunctions,
	IDataObject,
	INodeType,
	INodeTypeDescription,
	IWebhookResponseData,
} from 'n8n-workflow';

import{
	zohoFormsApiRequest,
	getPicklistFormOptions
} from './GenericFunctions';

import {
   triggerForm
} from './descriptions';
const integratedService = "MSPowerAutomate";

export class ZohoFormsTrigger implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'Zoho Forms Trigger',
		name: 'zohoFormsTrigger',
		icon: 'file:ZohoForms.svg',
		group: ['trigger'],
		version: 1,
		description: 'Starts the workflow when new record is added to a form',
		defaults: {
			name: 'Zoho Forms Trigger',
		},
		properties:[
			...triggerForm,
		],
		inputs: [],
		outputs: ["main"],
		credentials: [
			{
				name: 'zohoFormsOAuth2Api',
				required: true,
			},
		],
		webhooks: [
			{
				name: 'default',
				httpMethod: 'POST',
				responseMode: 'onReceived',
				path: 'webhook',
			},
		],
		usableAsTool: true
	};
	methods = {
		loadOptions: {
			async getFormList(this: ILoadOptionsFunctions) {
				return await getPicklistFormOptions.call(this);
			},
			
		},
	}
	webhookMethods = {
        default: {
            async checkExists(this: IHookFunctions): Promise<boolean> {
                
				const webhookUrl = this.getNodeWebhookUrl('default');
                const webhookData = this.getWorkflowStaticData('node');
				const formlinkname = this.getNodeParameter('formlinkname') as string;
				const qs: IDataObject = {
					"formlinkname":formlinkname
				}
                const headers: IDataObject = {
					"zf_service": integratedService,
					"webhooks_url": webhookUrl,
				}
				const endpoint = 'api/resthooks';
                const responseData = await zohoFormsApiRequest.call(this, 'GET', endpoint, {}, qs, headers);
				
				const existingWebhook = responseData.webhooks?.find(
					(w: IDataObject) =>
						typeof w.webhook_url === 'string' &&
						w.webhook_url === webhookUrl
				);
				
				if (existingWebhook) {
					webhookData.webhookURI = existingWebhook.webhook_url;
					webhookData.webhook_id = existingWebhook.webhook_unique_id;
					return true;
				}
                    return false;
            },	
            async create(this: IHookFunctions): Promise<boolean> {
                const webhookData = this.getWorkflowStaticData('node');
                const webhookUrl = this.getNodeWebhookUrl('default');
				const formlinkname = this.getNodeParameter('formlinkname') as string;
				const qs: IDataObject = {
					"formlinkname":formlinkname
				}
				const headers: IDataObject = {
					"zf_service": integratedService,
					"webhooks_url": webhookUrl,
				}
                const endpoint = 'api/resthooks';
                const responseData = await zohoFormsApiRequest.call(this, 'POST', endpoint, {}, qs, headers);

                if (responseData === undefined || responseData?.notifyId === undefined) {
                    return false;
                }
                webhookData.webhook_id = responseData.webhook_id;
				webhookData.formlink_name = formlinkname;
                return true;
            },

            async delete(this: IHookFunctions): Promise<boolean> {
                const webhookData = this.getWorkflowStaticData('node');
                const events = this.getNodeParameter('tiggerevents') as string[];

                const qs: IDataObject = {
                    formlinkname: webhookData.formlink_name,
                    webhook_id: webhookData.webhook_id,
                    name: events
                }
				const headers: IDataObject = {
					"zf_service": integratedService
				}

                if (webhookData.webhookURI !== undefined) {
                    try {
						const endpoint = '/api/resthooks'
                        await zohoFormsApiRequest.call(this, 'DELETE', endpoint, {}, qs, headers);
                    } catch {
                        return false;
                    }
                        delete webhookData.webhookURI;
                    }
                return true;
            },
        },
    };

    async webhook(this: IWebhookFunctions): Promise<IWebhookResponseData> {
        const bodyData = this.getBodyData();
        return {
            workflowData: [this.helpers.returnJsonArray(bodyData)],
        };
    }
}

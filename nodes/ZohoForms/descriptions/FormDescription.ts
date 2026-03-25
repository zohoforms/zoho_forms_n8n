import type { INodeProperties } from 'n8n-workflow';

  export const triggerForm: INodeProperties[] = [
	{ 
		displayName: 'Form',
		name: 'formlinkname',
		type: 'options',
		default: '',
		description: 'Select the form from the list or give form link name',
		hint: 'Select the form from the list or give form link name',
		typeOptions: {
            loadOptionsMethod: 'getFormList',
        },
		required: true,
	}
];
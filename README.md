![Banner image](https://user-images.githubusercontent.com/10284570/173569848-c624317f-42b1-45a6-ab09-f0ea3c247648.png)

# Zoho Forms integration with n8n
Zoho Forms is a powerful data collection tool that helps businesses capture, manage, and act on information efficiently. n8n integration with Zoho Forms enables you to automate workflows based on form submissions and streamline your business processes.
You can design custom workflows using triggers automate tasks such as lead management, notifications, CRM updates, and more.
To learn more about n8n:
[n8n homepage](https://n8n.io/).
To learn more about Zoho Forms: 
[Zoho Forms homepage](https://www.zoho.com/forms/).
In case of any technical queries 
[Contact sales](mailto:sales@zohocorp.com)
## Pre-requisites
- n8n admin login account (https://app.n8n.cloud/login)
- Zoho Forms account
## Installation 
You can install the Zoho Forms nodes for n8n via  [npm](https://www.npmjs.com/) with the package name as n8n-nodes-zohoforms.
- To install :
   - Log in to your n8n account.
   - Navigate to more options->Settings->Community nodes->Install.
   - Enter the package name (n8n-nodes-zohoforms)

## Configuration 
Follow the steps below to integrate Zoho Forms with n8n:
- Log in to your n8n account.
- Select Create Credential -> Add Credential dialog box -> Enter Zohoforms OAuth2 API -> Click Continue.
- Copy the Authorized Redirection URL from the connection page.
- Access the [Zoho Developer Console](https://api-console.zoho.com/) to create a new Client ID and Client Secret to establish the connection between n8n and Zoho Forms.
- Click on Get Started if you have no existing Client. If you have an existing client, click on Add Client in the top-right corner. 
Select Server-based Applications in the Client Type window.
- Provide the appropriate Client Name and your domain in the Homepage URL along with the Authorized Redirect URL copied from the Connection page.
- Click Create to generate the Client ID and Client Secret.
- Enter the Client ID and Client secret in the Connection Page and click Connect my account.
- Now, the connection between n8n and Zoho Forms is established, and the next step is to create your workflow.
- Click Create Workflow -> Add first step -> search and select Zoho Forms on the right pane.
- Build your desired workflow with the list triggers (Choose your form)
- Once the workflow is created, you can test it by selecting the Test Workflow option.
## Troubleshooting 
Write to us in case of any queries
[Contact support](mailto:support@zohoforms.com)
### Description
This page explains the integration of Zoho Forms with n8n. n8n is an open-source workflow automation platform that enables seamless integration between applications and services.
For more information on Zoho Forms : https://www.zoho.com/forms/
### Required
- Zoho Forms account and n8n admin account.
- Module installation and configuration:
- Information on how the integration between Zoho Forms and n8n can be made is found in this Readme file.
- For further queries, : (support@zohoforms.com)

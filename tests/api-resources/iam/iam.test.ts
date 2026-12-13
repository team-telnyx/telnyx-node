// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import Telnyx from 'telnyx';

const client = new Telnyx({
  apiKey: 'My API Key',
  baseURL: process.env['TEST_API_BASE_URL'] ?? 'http://127.0.0.1:4010',
});

describe('resource iam', () => {
  // Mock server tests are disabled
  test.skip('retrieveAccessLogs', async () => {
    const responsePromise = client.iam.retrieveAccessLogs();
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('retrieveAccessLogs: request options and params are passed correctly', async () => {
    // ensure the request options are being passed correctly by passing an invalid HTTP method in order to cause an error
    await expect(
      client.iam.retrieveAccessLogs(
        {
          end_time: '2019-12-27T18:11:19.117Z',
          'filter[action]': ['string'],
          'filter[cred_id]': ['string'],
          'filter[decision_reason]': ['string'],
          'filter[decision]': 'allow',
          'filter[request_id]': ['string'],
          'filter[role_id]': ['182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e'],
          'filter[service_account_id]': ['string'],
          'filter[user_id]': ['string'],
          'page[after]': 'page[after]',
          'page[size]': 1,
          start_time: '2019-12-27T18:11:19.117Z',
        },
        { path: '/_stainless_unknown_path' },
      ),
    ).rejects.toThrow(Telnyx.NotFoundError);
  });

  // Mock server tests are disabled
  test.skip('explain: only required params', async () => {
    const responsePromise = client.iam.explain({
      action: 'number_order.create',
      auth_method: 'oauth2',
      principal_id: 'e6cd1ff6-6e3a-4ff3-88d5-2234142c1df2',
      principal_type: 'service_account',
    });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('explain: required and optional params', async () => {
    const response = await client.iam.explain({
      action: 'number_order.create',
      auth_method: 'oauth2',
      principal_id: 'e6cd1ff6-6e3a-4ff3-88d5-2234142c1df2',
      principal_type: 'service_account',
      ip: 'ip',
    });
  });

  // Mock server tests are disabled
  test.skip('simulate: only required params', async () => {
    const responsePromise = client.iam.simulate({
      principal_id: 'b1d7e2c4-9a3f-4e58-8c61-0f2a7d5e9b13',
      principal_type: 'user',
      requests: [
        { action: 'number_order.create', auth_method: 'oauth2' },
        { action: 'number.delete', auth_method: 'oauth2' },
      ],
      with_role_ids: ['8c4a9715-0246-4c6f-9eca-390e13bd8af0'],
    });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('simulate: required and optional params', async () => {
    const response = await client.iam.simulate({
      principal_id: 'b1d7e2c4-9a3f-4e58-8c61-0f2a7d5e9b13',
      principal_type: 'user',
      requests: [
        {
          action: 'number_order.create',
          auth_method: 'oauth2',
          ip: 'ip',
        },
        {
          action: 'number.delete',
          auth_method: 'oauth2',
          ip: 'ip',
        },
      ],
      with_role_ids: ['8c4a9715-0246-4c6f-9eca-390e13bd8af0'],
    });
  });
});
